#!/usr/bin/env python3
"""
Pushes the local tree to GitHub with dulwich, so a plain `git push` works even where
the git binary is not installed.

Usage:
    python3 scripts/push_with_dulwich.py --token <github-token> [--branch main]

The token needs the `repo` scope. It is read from the argument or the `GITHUB_TOKEN`
environment variable, and is never written to disk.
"""

import argparse
import os
import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent

try:
    from dulwich import porcelain
    from dulwich.repo import Repo
except ImportError:
    print("error: dulwich is not installed. Run: pip install dulwich", file=sys.stderr)
    sys.exit(2)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--token", default=os.environ.get("GITHUB_TOKEN"))
    parser.add_argument("--remote", default="https://github.com/justningjx/xueao.git")
    parser.add_argument("--branch", default="main")
    parser.add_argument("--message", default="feat: 雪獒 — 国产 AI 适配与中英文官网")
    args = parser.parse_args()

    if not args.token:
        print("error: a GitHub token is required (--token or GITHUB_TOKEN)", file=sys.stderr)
        return 2

    repo = Repo.init(REPO_ROOT)
    stage = repo.open_index()

    ignored_dirs = {"node_modules", ".git", "dist", "out", "build", ".next", "__pycache__"}
    ignored_names = {".DS_Store", "pnpm-lock.yaml", "package-lock.json"}

    count = 0
    for path in sorted(REPO_ROOT.rglob("*")):
        if not path.is_file():
            continue
        relative = path.relative_to(REPO_ROOT)
        if any(part in ignored_dirs for part in relative.parts):
            continue
        if path.name in ignored_names or path.suffix in {".log", ".pyc", ".tmp"}:
            continue
        stage.add(str(path))
        count += 1

    print(f"staged {count} files")

    object_store = repo.object_store
    tree_id = object_store.write_tree()
    author = b"Xueao <xueao@users.noreply.github.com>"
    committer = author
    commit_id = object_store.write_commit(
        tree=tree_id,
        message=args.message.encode(),
        author=author,
        committer=committer,
        author_time=0,
        commit_time=0,
        author_timezone=0,
        commit_timezone=0,
    )

    # Point the branch at the new commit.
    refs = repo.refs
    try:
        refs.set_symbolic_ref(b"HEAD", b"refs/heads/" + args.branch.encode())
    except Exception:  # noqa: BLE001 - a detached HEAD is fine
        pass
    refs[b"refs/heads/" + args.branch.encode()] = commit_id
    print(f"committed {commit_id.decode()[:10]} on {args.branch}")

    encoded = args.token.encode()
    url = args.remote.replace("https://", f"https://x:{encoded.decode()}@")
    porcelain.push(repo, url, f"refs/heads/{args.branch}", outstream=sys.stdout, errstream=sys.stderr)
    print(f"\npushed to {args.remote} ({args.branch})")
    return 0


if __name__ == "__main__":
    sys.exit(main())
