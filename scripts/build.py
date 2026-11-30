"""Build the exhibition's complete reader content from the existing eight essays.

Only the reader edition is included. Editorial records and local working data
remain outside the public assets. Run with Python 3 from any working directory.
"""

from pathlib import Path
import hashlib
import html
import json
import re
import shutil
import tempfile
import os
import argparse


WORKSPACE = Path(__file__).resolve().parents[1]
SOURCE = WORKSPACE / "writings" / "graybox"
OUTPUT = WORKSPACE / "exports" / "graybox"
IMAGE_SOURCE = WORKSPACE / "assets" / "event-coordinate-map.png"
IMAGE_TARGET = "assets/event-coordinate-map.png"
CHAPTER_FILES = (
    "01-discipline-and-agency.md",
    "02-screen-and-cloud.md",
    "03-doubles-and-territories.md",
    "04-representation-and-situated-worlds.md",
    "05-architecture-drawing-and-worldmaking.md",
    "06-time-and-unfinished.md",
    "07-strangeness-and-address.md",
    "08-fragments-and-open-claims.md",
)
IMAGE = re.compile(r"!\[([^\]\n]*)\]\(<?([^\n)>]+)>?\)")


def inline(text):
    """Escape raw HTML before handling the limited Markdown used in the essays."""
    escaped = html.escape(text, quote=True)
    escaped = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", escaped)
    escaped = re.sub(r"(?<!\*)\*([^*]+)\*(?!\*)", r"<em>\1</em>", escaped)
    return escaped


def body_html(markdown):
    blocks = re.split(r"\n\s*\n", markdown.strip())
    assert blocks[0].startswith("# ")
    rendered = []
    paragraphs = []
    for block in blocks[1:]:
        image = IMAGE.fullmatch(block)
        if image:
            if Path(image[2]).name not in (IMAGE_SOURCE.name, "Statement_I am the Absolute Center of the World-01.png"):
                raise ValueError(f"Unmapped reader image: {image[2]}")
            rendered.append(
                '<figure class="essay-figure"><img src="'
                + IMAGE_TARGET
                + '" alt="'
                + html.escape(image[1], quote=True)
                + '" loading="lazy" decoding="async"></figure>'
            )
        elif block.startswith("## "):
            rendered.append("<h2>" + inline(block[3:]) + "</h2>")
        else:
            if re.search(r"(?<!!)\[[^\]\n]+\]\(", block):
                raise ValueError("Reader content must not depend on document links")
            rendered.append("<p>" + inline(block).replace("\n", "<br>") + "</p>")
            paragraphs.append(block)
    if not paragraphs:
        raise ValueError("Missing chapter prose")
    return "\n".join(rendered), paragraphs[0]


def read_directory():
    directory = (SOURCE / "00-preface.md").read_text(encoding="utf-8-sig")
    entries = []
    group = None
    lines = directory.splitlines()
    for index, line in enumerate(lines):
        if line.startswith("### "):
            group = line[4:]
        elif line.startswith("#### "):
            match = re.fullmatch(r"#### (\d\d) · (.+)", line)
            if not match:
                raise ValueError(f"Unexpected directory entry: {line}")
            question = next(text.strip() for text in lines[index + 1:] if text.strip())
            entries.append({"number": int(match[1]), "title": match[2], "question": question, "group": group})
    assert [entry["number"] for entry in entries] == list(range(1, 9))
    assert all(entry["group"] for entry in entries)
    return entries


PARTS = {
    0: "我们怎样被塑造",
    3: "我们怎样组织和建造世界",
    5: "作品怎样交出，又怎样继续",
}
IMAGE = re.compile(r"!\[([^\]\n]*)\]\(<?([^\n)>]+)>?\)")


def image_for_book(match):
    asset = (BASE / match[2]).resolve()
    relative = asset.relative_to(ROOT)
    if not asset.is_file():
        raise ValueError(f"Missing image: {relative}")
    return f"![{match[1]}]({relative.as_posix()})"


def book_text():
    sections = [(BASE / "00-preface.md").read_text(encoding="utf-8-sig").strip()]
    for index, filename in enumerate(CHAPTERS):
        text = (BASE / filename).read_text(encoding="utf-8-sig").strip()
        if "## 写作依据" in text or re.search(r"〔\d+〕", text):
            raise ValueError(f"Editorial notes remain in {filename}")
        if index in PARTS:
            sections.append("## " + PARTS[index])
        text = IMAGE.sub(image_for_book, text)
        sections.append(re.sub(r"^(#{1,4}) ", r"##\1 ", text, flags=re.M))
    book = "\n\n---\n\n".join(sections) + "\n"
    if re.search(r"(?<!!)\[[^\]\n]+\]\(", book):
        raise ValueError("Reader edition must not depend on document links")
    if "\ufffd" in book or re.search(r"[A-Za-z]:[/\\]", book):
        raise ValueError("Unexpected replacement character or machine-specific path")
    return book


BASE = SOURCE
ROOT = WORKSPACE
CHAPTERS = CHAPTER_FILES

def build(check=False):
    chapters = []
    for index, (filename, entry) in enumerate(zip(CHAPTER_FILES, read_directory(), strict=True)):
        source = (SOURCE / filename).read_text(encoding="utf-8-sig")
        if "## 写作依据" in source or re.search(r"〔\d+〕", source):
            raise ValueError(f"Editorial notes found in {filename}")
        rendered, excerpt = body_html(source)
        chapters.append({"id": f"chapter-{index + 1:02d}", "index": index,
            "title": entry["title"], "question": entry["question"], "bodyHtml": rendered,
            "excerpt": excerpt, "group": entry["group"]})
    inputs = [SOURCE / "00-preface.md", *(SOURCE / name for name in CHAPTER_FILES),
        IMAGE_SOURCE, Path(__file__).resolve(), WORKSPACE / "collections.json"]
    source_files = {p.relative_to(WORKSPACE).as_posix(): hashlib.sha256(p.read_bytes()).hexdigest() for p in inputs}
    payload = {
        "content.json": (json.dumps({"schema":"spark-reader-v1", "collection":"graybox", "chapters":chapters}, ensure_ascii=False, indent=2)+"\n").encode(),
        "GRAYBOX.md": book_text().encode(),
        IMAGE_TARGET: IMAGE_SOURCE.read_bytes(),
    }
    for name in ("00-preface.md", *CHAPTER_FILES):
        payload["writings/"+name] = (SOURCE/name).read_bytes()
    manifest = {"schema":"spark-export-v1", "collection":"graybox",
        "repository":"https://github.com/PseudoPau/Spark", "sourceFiles":source_files,
        "sourceDigest":hashlib.sha256(json.dumps(source_files, sort_keys=True).encode()).hexdigest(),
        "files":{name:hashlib.sha256(data).hexdigest() for name,data in payload.items()}}
    payload["manifest.json"] = (json.dumps(manifest, ensure_ascii=False, indent=2)+"\n").encode()
    if check:
        expected = set(payload)
        actual = {p.relative_to(OUTPUT).as_posix() for p in OUTPUT.rglob("*") if p.is_file()} if OUTPUT.exists() else set()
        if actual != expected or any(not (OUTPUT/name).is_file() or (OUTPUT/name).read_bytes()!=data for name,data in payload.items()):
            raise ValueError("Spark export is stale; run python3 scripts/build.py")
        print("Spark export matches all sources and assets.")
        return
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    staged = Path(tempfile.mkdtemp(prefix=".graybox-", dir=OUTPUT.parent))
    backup = staged.with_name(staged.name+"-previous")
    try:
        for name,data in payload.items():
            target=staged/name; target.parent.mkdir(parents=True, exist_ok=True); target.write_bytes(data)
        if OUTPUT.exists(): OUTPUT.rename(backup)
        try: staged.rename(OUTPUT)
        except BaseException:
            if backup.exists(): backup.rename(OUTPUT)
            raise
    finally:
        if staged.exists(): shutil.rmtree(staged)
        if backup.exists(): shutil.rmtree(backup)
    print(f"Built Spark graybox export: {len(chapters)} chapters; {manifest['sourceDigest'][:12]}")

if __name__ == "__main__":
    parser=argparse.ArgumentParser(description="Build the published Graybox writing collection; no network or model calls.")
    parser.add_argument("--check", action="store_true")
    build(parser.parse_args().check)
