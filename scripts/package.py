#!/usr/bin/env python3
"""
Packages the project into a single archive, for pushing from a machine that has git.

Usage:
    python3 scripts/package.py            # writes ../xueao-source.zip
    python3 scripts/package.py --out /tmp/xueao.zip
"""

import argparse
import os
import zipfile
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent

IGNORED_DIRS = {".git", "node_modules", "dist", "out", "build", ".next", "__pycache__", ".venv"}
IGNORED_NAMES = {".DS_Store", "pnpm-lock.yaml", "package-lock.json", "yarn.lock"}


def should_include(path: Path) -> bool:
    relative = path.relative_to(REPO_ROOT)
    if any(part in IGNORED_DIRS for part in relative.parts):
        return False
    return path.name not in IGNORED_NAMES


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--out", default=str(REPO_ROOT.parent / "xueao-source.zip"))
    args = parser.parse_args()

    out = Path(args.out)
    count = 0
    with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as archive:
        for path in sorted(REPO_ROOT.rglob("*")):
            if not path.is_file() or not should_include(path):
                continue
            arcname = Path("xueao") / path.relative_to(REPO_ROOT)
            archive.write(path, arcname.as_posix())
            count += 1

    size = os.path.getsize(out) / 1024
    print(f"packaged {count} files -> {out} ({size:.1f} KiB)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
