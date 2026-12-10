#!/usr/bin/env python3
"""Create an allowlisted Spark Pages artifact. Never publish the repository root."""
import argparse
from html.parser import HTMLParser
import hashlib
import json
import shutil
from pathlib import Path
import tempfile

ROOT = Path(__file__).resolve().parents[1]
EXPORT = ROOT / "exports" / "graybox"
PUBLICATION = ("optical-edition.css", "optical-edition.js", "optical-content.js", "index.html", "reader.html", "edition-next.json", "sparks.json", "publication.css", "publication.js", "reading-diagrams.js", "eveneedle-preview.png")
PUBLIC = ("content.json", "writings/00-preface.md", "assets/event-coordinate-map.png")

class VisibleText(HTMLParser):
    def __init__(self):
        super().__init__()
        self.parts = []

    def handle_data(self, text):
        self.parts.append(text)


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
    fragments_file = checked_file(ROOT / "editorial-preview/sparks.json", ROOT)
    fragments = json.loads(fragments_file.read_text(encoding="utf-8"))
    if fragments.get("schema") != "spark-fragments-v1" or not isinstance(fragments.get("items"), list):
        raise ValueError("Unexpected fragments schema")
    seen = set()
    for item in fragments["items"]:
        key = item.get("id")
        if not isinstance(key, str) or not key.startswith("spark-") or key in seen:
            raise ValueError("Invalid or duplicate fragment ID")
        seen.add(key)
        if item.get("status") != "published":
            raise ValueError("Unpublished fragment in public source")
        if item.get("origin") not in ("editorial", "proposal", "quote") or item.get("chapter") not in expected:
            raise ValueError("Untraceable fragment")
        if any(not isinstance(item.get(k), str) or not item[k].strip() for k in ("type", "title", "body", "source", "question")):
            raise ValueError("Incomplete fragment")
        if item["origin"] == "quote":
            parser = VisibleText()
            parser.feed(next(c["bodyHtml"] for c in data["chapters"] if c["id"] == item["chapter"]))
            if item["body"] not in "".join(parser.parts):
                raise ValueError("Quotation is absent from current chapter: " + key)
    if not seen:
        raise ValueError("No published fragments")
    edition = json.loads(checked_file(ROOT / "editorial-preview/edition-next.json", ROOT).read_text(encoding="utf-8"))
    materials = edition.get("items", [])
    pairs = edition.get("pairs", [])
    material_ids = {item.get("id") for item in materials}
    if not materials or not pairs or None in material_ids or len(material_ids) != len(materials):
        raise ValueError("Invalid review edition material IDs")
    for item in materials:
        if any(not isinstance(item.get(k), str) or not item[k].strip() for k in ("id", "type", "title", "body", "source", "status")):
            raise ValueError("Incomplete review edition material")
        if item.get("image") and item["image"] not in ("./eveneedle-preview.png", "../exports/graybox/assets/event-coordinate-map.png"):
            raise ValueError("Review edition image outside public allowlist")
    for pair in pairs:
        if pair.get("a") == pair.get("b") or any(pair.get(k) not in material_ids for k in ("a", "b", "next")):
            raise ValueError("Invalid review edition connection")
    output.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(prefix=".spark-build-", dir=output.parent) as tmp:
        site = Path(tmp) / "site"
        (site / "editorial-preview").mkdir(parents=True)
        for name in PUBLICATION:
            shutil.copyfile(checked_file(ROOT / "editorial-preview" / name, ROOT), site / "editorial-preview" / name)
        (site / "reader").mkdir()
        shutil.copyfile(checked_file(ROOT / "public/reader/typography.css", ROOT), site / "reader/typography.css")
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
        expected_files = {"index.html", ".nojekyll", "reader/typography.css"} | {"editorial-preview/" + name for name in PUBLICATION} | {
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
