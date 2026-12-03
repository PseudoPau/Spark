#!/usr/bin/env python3
"""Create an allowlisted Spark Pages artifact. Never publish the repository root."""
import argparse
import hashlib
import json
import shutil
from pathlib import Path
import tempfile

ROOT = Path(__file__).resolve().parents[1]
EXPORT = ROOT / "exports" / "graybox"
PUBLIC = ("content.json", "writings/00-preface.md", "assets/event-coordinate-map.png")

def checked_file(path, root):
    if not path.is_file() or path.resolve() != path.absolute() or not path.resolve().is_relative_to(root.resolve()):
        raise ValueError(f"Expected regular file inside {root}: {path}")
    return path

def build(output):
    output = output.expanduser().absolute()
    if output.exists() or output.is_symlink():
        raise FileExistsError(f"Output already exists: {output}; use a new directory")
    manifest = json.loads(checked_file(EXPORT / "manifest.json", EXPORT).read_text(encoding="utf-8"))
    if manifest.get("schema") != "spark-export-v1" or manifest.get("collection") != "graybox":
        raise ValueError("Unexpected public export manifest")
    for relative in PUBLIC:
        path = checked_file(EXPORT / relative, EXPORT)
        if hashlib.sha256(path.read_bytes()).hexdigest() != manifest["files"].get(relative):
            raise ValueError(f"Export digest mismatch: {relative}")
    data = json.loads((EXPORT / "content.json").read_text(encoding="utf-8"))
    if data.get("schema") != "spark-reader-v1" or data.get("collection") != "graybox":
        raise ValueError("Unexpected reader contract")
    expected = [f"chapter-{i:02}" for i in range(1, 9)]
    if [c["id"] for c in data["chapters"]] != expected:
        raise ValueError("Unexpected chapter list; review publication scope")
    if any(not c.get("title") or not c.get("question") or not c.get("bodyHtml") for c in data["chapters"]):
        raise ValueError("Incomplete chapter")
    preview = checked_file(ROOT / "editorial-preview/index.html", ROOT)
    output.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(prefix=".spark-build-", dir=output.parent) as tmp:
        site = Path(tmp) / "site"
        (site / "editorial-preview").mkdir(parents=True)
        shutil.copyfile(preview, site / "editorial-preview/index.html")
        for relative in PUBLIC:
            target = site / "exports/graybox" / relative
            target.parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(EXPORT / relative, target)
        (site / ".nojekyll").touch()
        (site / "index.html").write_text(
            '<!doctype html><html lang="zh-CN"><meta charset="utf-8">'
            '<meta name="viewport" content="width=device-width,initial-scale=1">'
            '<title>Spark</title><meta http-equiv="refresh" content="0;url=./editorial-preview/">'
            '<a href="./editorial-preview/">Enter Spark / 阅读 Spark</a></html>',
            encoding="utf-8",
        )
        actual = {p.relative_to(site).as_posix() for p in site.rglob("*") if p.is_file()}
        expected_files = {"index.html", ".nojekyll", "editorial-preview/index.html"} | {
            "exports/graybox/" + relative for relative in PUBLIC
        }
        if actual != expected_files:
            raise ValueError("Unexpected public artifact files")
        if output.exists() or output.is_symlink():
            raise FileExistsError(output)
        site.rename(output)
    print(f"Spark public artifact: {output}")
    for path in sorted(expected_files):
        print(" ", path)

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", required=True, type=Path)
    build(parser.parse_args().output)
