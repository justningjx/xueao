#!/usr/bin/env python3
"""
Creates the 雪獒 repository on GitHub and pushes the local tree to it.

The repo is created as a fork of `stablyai/orca` so the upstream history and the MIT
licence lineage stay intact, then the local tree is committed on top and pushed to a
`xueao` branch.

Usage:
    python3 scripts/publish.py --token <github-token> [--repo-name xueao] [--dry-run]

The token needs the `repo` scope. It is read from the argument or the `GITHUB_TOKEN`
environment variable, and is never written to disk.
"""

import argparse
import base64
import json
import os
import ssl
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

API = "https://api.github.com"
REPO_ROOT = Path(__file__).resolve().parent.parent


def build_ssl_context():
    """
    The interpreter's own CA store can be incomplete on some hosts, which makes every
    request fail the TLS handshake. certifi's bundle is used when it is available.
    """
    context = ssl.create_default_context()
    try:
        import certifi

        context.load_verify_locations(certifi.where())
    except Exception:  # noqa: BLE001 - the default store is a fine fallback
        pass
    return context


SSL_CONTEXT = build_ssl_context()

# Files and folders that never belong in the published tree.
IGNORED_DIRS = {
    ".git", "node_modules", "dist", "out", "build", ".next", "coverage",
    ".turbo", ".cache", ".venv", "__pycache__", ".DS_Store", ".idea", ".vscode",
}
IGNORED_FILES = {".DS_Store", "pnpm-lock.yaml", "package-lock.json", "yarn.lock"}
IGNORED_SUFFIXES = (".log", ".pyc", ".tmp", ".orig", ".rej")

# The site is built from source; its output is committed, so it is not ignored.
COMMITTED_FILES = {
    "README.md", "LICENSE",
    "docs/china-agents.md",
    "website/public/index.html",
    "website/public/globals.css",
    "website/public/favicon.svg",
    "website/public/routes.json",
    "website/public/zh/index.html",
    "website/public/en/index.html",
}


class GitHubError(RuntimeError):
    pass


def request(method: str, url: str, token: str, payload=None, raw=False):
    data = json.dumps(payload).encode() if payload is not None else None
    req = urllib.request.Request(url, data=data, method=method)
    req.add_header("Authorization", f"Bearer {token}")
    req.add_header("Accept", "application/vnd.github+json")
    req.add_header("X-GitHub-Api-Version", "2022-11-28")
    req.add_header("User-Agent", "xueao-publish")
    if data:
        req.add_header("Content-Type", "application/json")

    # A slow link makes the TLS handshake time out now and then; a retry clears it.
    # Only the transport is retried, never a request GitHub rejected on its merits.
    attempts = 4
    for attempt in range(1, attempts + 1):
        try:
            with urllib.request.urlopen(req, timeout=90, context=SSL_CONTEXT) as response:
                body = response.read()
                return body if raw else (json.loads(body) if body else {})
        except urllib.error.HTTPError as error:
            detail = error.read().decode("utf-8", "replace")
            try:
                message = json.loads(detail).get("message", detail)
            except json.JSONDecodeError:
                message = detail
            raise GitHubError(f"{method} {url} -> {error.code}: {message}") from error
        except (urllib.error.URLError, TimeoutError, OSError) as error:
            reason = getattr(error, "reason", error)
            if attempt == attempts:
                raise GitHubError(f"{method} {url} -> {reason}") from error
            wait = 2 * attempt
            print(f"    {reason}; retrying in {wait}s ({attempt}/{attempts})")
            time.sleep(wait)


def collect_files(root: Path):
    """The files to publish, as (relative path, bytes) pairs."""
    collected = []
    for path in sorted(root.rglob("*")):
        if not path.is_file():
            continue
        relative = path.relative_to(root)
        parts = relative.parts
        if any(part in IGNORED_DIRS for part in parts):
            continue
        # The overlay holds upstream files at their upstream paths; they are pushed
        # separately, so they must not also land under `overlay/` in the tree.
        if parts[0] == "overlay":
            continue
        if path.name in IGNORED_FILES or path.suffix in IGNORED_SUFFIXES:
            continue
        if path.name.startswith(".env"):
            continue
        collected.append((relative.as_posix(), path.read_bytes()))
    return collected


def collect_overlay(root: Path):
    """
    The modified upstream files, keyed by the path they take in the forked repository.

    `overlay/` holds upstream files with 雪獒's edits applied. They are pushed at their
    upstream paths, so the fork's copies are replaced by the edited ones and the new
    agents actually register themselves in the running app.
    """
    overlay_root = root / "overlay"
    if not overlay_root.is_dir():
        return {}
    overlay = {}
    for path in sorted(overlay_root.rglob("*")):
        if not path.is_file():
            continue
        relative = path.relative_to(overlay_root)
        overlay[relative.as_posix()] = path.read_bytes()
    return overlay


def ensure_repo(token: str, repo_name: str, owner: str):
    """The fork if it can be made, else an empty repository under the account."""
    user = request("GET", f"{API}/user", token)
    login = user["login"]
    target = f"{login}/{repo_name}"

    try:
        existing = request("GET", f"{API}/repos/{target}", token)
        print(f"  repository already exists: {target}")
        return target, existing
    except GitHubError:
        pass

    # A fork keeps the upstream history and the licence lineage.
    try:
        request("POST", f"{API}/repos/stablyai/orca/forks", token, {"name": repo_name})
        print(f"  forked stablyai/orca -> {target}")
        return target, request("GET", f"{API}/repos/{target}", token)
    except GitHubError as error:
        print(f"  fork unavailable ({error}); creating a standalone repository instead")

    request("POST", f"{API}/user/repos", token, {
        "name": repo_name,
        "description": "雪獒 Xueao — 开源的 AI 编排器，让多个 AI 编程助手在隔离的工作区里并行干活 / An open-source AI orchestrator for running multiple AI coding agents in parallel",
        "private": False,
        "has_issues": True,
        "has_wiki": True,
        "license_template": "mit",
    })
    print(f"  created repository: {target}")
    return target, request("GET", f"{API}/repos/{target}", token)


def push_tree(token: str, target: str, files, branch: str, message: str, dry_run: bool):
    """Commits the files onto `branch` through the Git Data API."""
    owner, name = target.split("/", 1)

    if dry_run:
        print(f"  [dry-run] would push {len(files)} files to {target}:{branch}")
        return
    reference = request("GET", f"{API}/repos/{target}/git/ref/heads/{branch}", token, raw=False) \
        if branch_exists(token, target, branch) else None

    base_tree = None
    parent_commit = None
    if reference:
        base_tree = reference["object"]["sha"]
        commit = request("GET", f"{API}/repos/{target}/git/commits/{base_tree}", token)
        parent_commit = commit["sha"]

    # One blob per file, uploaded in parallel batches.
    tree_entries = []
    for index, (relative, content) in enumerate(files, start=1):
        blob = request("POST", f"{API}/repos/{target}/git/blobs", token, {
            "content": base64.b64encode(content).decode(),
            "encoding": "base64"
        })
        mode = "100755" if relative.endswith(".sh") else "100644"
        tree_entries.append({
            "path": relative,
            "mode": mode,
            "type": "blob",
            "sha": blob["sha"]
        })
        if index % 20 == 0:
            print(f"    uploaded {index}/{len(files)} blobs")

    tree = request("POST", f"{API}/repos/{target}/git/trees", token, {
        "tree": tree_entries,
        "base_tree": base_tree
    })

    commit_payload = {
        "message": message,
        "tree": tree["sha"]
    }
    if parent_commit:
        commit_payload["parents"] = [parent_commit]

    commit = request("POST", f"{API}/repos/{target}/git/commits", token, commit_payload)

    if reference:
        request("PATCH", f"{API}/repos/{target}/git/refs/heads/{branch}", token, {
            "sha": commit["sha"], "force": True
        })
    else:
        request("POST", f"{API}/repos/{target}/git/refs", token, {
            "ref": f"refs/heads/{branch}", "sha": commit["sha"]
        })

    print(f"  committed {commit['sha'][:10]} -> {target}:{branch}")


def branch_exists(token: str, target: str, branch: str) -> bool:
    try:
        request("GET", f"{API}/repos/{target}/git/ref/heads/{branch}", token)
        return True
    except GitHubError:
        return False


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--token", default=os.environ.get("GITHUB_TOKEN"))
    parser.add_argument("--repo-name", default="xueao")
    parser.add_argument("--branch", default="main")
    parser.add_argument("--dry-run", action="store_true")
    parser.add_argument("--message", default="feat: 雪獒 — 国产 AI 适配与中英文官网")
    args = parser.parse_args()

    if not args.token:
        print("error: a GitHub token is required (--token or GITHUB_TOKEN)", file=sys.stderr)
        return 2

    print("=> collecting files")
    files = collect_files(REPO_ROOT)
    print(f"   {len(files)} files, {sum(len(c) for _, c in files) / 1024:.1f} KiB")

    overlay = collect_overlay(REPO_ROOT)
    if overlay:
        print(f"   {len(overlay)} overlay files replace their upstream copies")

    print("=> ensuring the repository")
    target, repo = ensure_repo(args.token, args.repo_name, "ningjx")

    print(f"=> pushing to {target}:{args.branch}")
    push_tree(args.token, target, files, args.branch, args.message, args.dry_run)

    if overlay and not args.dry_run:
        print("=> applying the overlay over the upstream files")
        push_tree(args.token, target, list(overlay.items()), args.branch,
                  "feat(雪獒): 注册国产 AI agent 到上游的注册表与目录", args.dry_run)

    print(f"\nDone. {target} -> https://github.com/{target}")
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except GitHubError as error:
        print(f"error: {error}", file=sys.stderr)
        sys.exit(1)
