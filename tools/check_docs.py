"""Mechanical checks for the knowledge pages. Run from the repository root:

    python tools/check_docs.py            # errors and warnings
    python tools/check_docs.py --strict   # warnings also fail (use before a release)

Checks:
  - ja/ and en/ contain the same files (same relative paths)
  - every topic page has the title, summary and "applies to" lines and the required sections
  - relative links point to existing pages (links into a folder that is not published yet are warnings)
  - English pages contain no Japanese outside code; no local absolute paths; no internal record markers
  - search-index.js and search-index-api.js are up to date with the pages
  - verse-language/ and ue6/ pages have their own header and section rules (AREA_HEAD)
  - Verse API reference pages (verse-api/) have the title, summary and applies lines and a declaration section
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8", errors="replace")
ROOT = Path(__file__).resolve().parent.parent
KNOWLEDGE = ROOT / "knowledge"
LANGS = ("ja", "en")

# Japanese pages use everyday headings chosen per page; only the closing sections are fixed (CONVENTIONS.ja.md)
HEAD = {
    "ja": {"summary": r"^> 要約: \S", "applies": r"^> 対象: UEFN v\d+\.\d+",
           "sections": ["## 関連"]},
    "en": {"summary": r"^> Summary: \S", "applies": r"^> Applies to: UEFN v\d+\.\d+",
           "sections": ["## Problem / Background", "## Solution"]},
}
# verse-language/ (one language item per page) and ue6/ (UE6 development branch) have their own page shapes
AREA_HEAD = {
    "verse-language": {"ja": {"applies": HEAD["ja"]["applies"], "sections": ["## 関連"]},
                       "en": {"applies": HEAD["en"]["applies"], "sections": ["## Samples"]}},
    "ue6": {"ja": {"applies": r"^> 対象: UE6 開発版（main、\d{4}-\d\d）", "sections": ["## 関連"]},
            "en": {"applies": r"^> Applies to: UE6 development branch \(main, \d{4}-\d\d\)", "sections": ["## What it does"]}},
    "extra": {"ja": {"applies": r"^> 対象: \S", "sections": []},
              "en": {"applies": r"^> Applies to: \S", "sections": []}},
}
OPTIONAL_ORDER = {"ja": ["## 関連"],
                  "en": ["## Problem / Background", "## Solution", "## Anti-patterns", "## Related"]}
FORBIDDEN = {
    "local path": re.compile(r"(?<![A-Za-z0-9])[A-Za-z]:[\\]|[\\]Users[\\]"),
    "internal record": re.compile(r"VerificationLog|\bR-[A-Z]{2,3}-[\w-]+|作業ログ|LayoutLog|HumanReview|UpdateTodo"),
    "unreleased/private source": re.compile(r"\bUE6\b|UE ?6 main|Upcoming|未リリース|未提供"),
    "project letter": re.compile(r"プロジェクト[A-D](?![a-zA-Z])|\bProject [A-D]\b"),
    "dropped section": re.compile(r"^## (変更履歴|出典|Change ?log|Sources?)\s*$", re.M | re.I),
    "old marker": re.compile(r"⚠"),
}
# The site states facts and carries no confidence markers (CONVENTIONS.md). Checked outside code.
MARKER = re.compile(r"／ ?確かさ[:：]|\| Confidence:|^## 確認したこと|確認済み（|片側だけ確認|（未検証[）・、]|・未検証）"
                    r"|\bPartially verified\b|\((?:Unv|V|v|unv)erified\b|\bBuild-verified\b|\bStandalone-verified\b", re.M)
API_SECTION = {"ja": "## 宣言", "en": "## Declaration"}
CJK = re.compile(r"[぀-ヿ㐀-鿿！-｠]")
LINK = re.compile(r"\]\(([^)\s#]+)(#[^)]*)?\)")
IMAGE = re.compile(r"!\[([^\]]*)\]\(([^)\s]+)\)")
ASSETS = ROOT / "assets"
IMAGE_MAX_KB = 600          # 1 枚の上限（大きい画面は切り抜くか縮める）
IMAGE_EXT = {".png", ".jpg", ".jpeg", ".webp", ".gif", ".svg"}


def strip_code(text: str) -> str:
    return re.sub(r"`[^`\n]*`", "", re.sub(r"```.*?```", "", text, flags=re.S))


def check() -> tuple[list[str], list[str]]:
    errors, warnings = [], []
    used_assets: set[Path] = set()
    files = {lang: {p.relative_to(KNOWLEDGE / lang).as_posix() for p in (KNOWLEDGE / lang).rglob("*.md")} for lang in LANGS}
    for a, b in (("ja", "en"), ("en", "ja")):
        for rel in sorted(files[a] - files[b]):
            errors.append(f"only in {a}/: {rel}")
    for lang in LANGS:
        for rel in sorted(files[lang]):
            p = KNOWLEDGE / lang / rel
            text = p.read_text(encoding="utf-8")
            where = f"{lang}/{rel}"
            if not text.startswith("# "):
                errors.append(f"{where}: first line must be '# Title'")
            api = rel.startswith("verse-api/")
            topic = p.name != "_Index.md" and (api or p.name != "README.md")
            if topic and api:
                spec = HEAD[lang]
                if not re.search(spec["summary"], text, re.M):
                    errors.append(f"{where}: missing summary line")
                if not re.search(spec["applies"], text, re.M):
                    errors.append(f"{where}: missing or malformed 'applies to' line")
                if API_SECTION[lang] not in text and p.name not in ("README.md", "Changes.md"):  # module READMEs list members only; Changes.md is the version history
                    errors.append(f"{where}: missing section '{API_SECTION[lang]}'")
            elif topic:
                spec = {**HEAD[lang], **AREA_HEAD.get(rel.split("/")[0], HEAD)[lang]}
                if not re.search(spec["summary"], text, re.M):
                    errors.append(f"{where}: missing summary line")
                if not re.search(spec["applies"], text, re.M):
                    errors.append(f"{where}: missing or malformed 'applies to' line")
                heads = re.findall(r"^## .+$", text, re.M)
                for s in spec["sections"]:
                    # a heading may carry a note in brackets, e.g. "## 解決策（全方式共通）"
                    if not any(h == s or h.startswith(s + "（") or h.startswith(s + " (") for h in heads):
                        errors.append(f"{where}: missing section '{s}'")
                known = [h for h in heads if h in OPTIONAL_ORDER[lang]]
                if known != sorted(known, key=OPTIONAL_ORDER[lang].index):
                    warnings.append(f"{where}: sections out of order")
            for name, pat in FORBIDDEN.items():
                if name == "unreleased/private source" and rel.split("/")[0] in AREA_HEAD | {"README.md": 0}:
                    continue               # UE6 (public source, own words) is allowed only in these areas and the table of contents
                for m in pat.finditer(text):
                    line = text.count("\n", 0, m.start()) + 1
                    errors.append(f"{where}:{line}: {name}: {m.group(0)!r}")
            prose = strip_code(text)
            for m in MARKER.finditer(prose):
                errors.append(f"{where}: confidence marker: {m.group(0)!r}")
            if lang == "en":
                for m in CJK.finditer(prose):
                    line = text.count("\n", 0, text.find(m.group(0))) + 1
                    errors.append(f"{where}:{line}: Japanese text in English page")
                    break
            for m in IMAGE.finditer(prose):
                alt, src = m.group(1).strip(), m.group(2)
                dest = (p.parent / src).resolve()
                if not alt:
                    errors.append(f"{where}: image without alt text -> {src}")
                if ASSETS not in dest.parents:
                    errors.append(f"{where}: image outside assets/ -> {src}")
                elif dest.exists():
                    used_assets.add(dest)
                    if lang == "en" and CJK.search(alt):
                        errors.append(f"{where}: Japanese alt text in English page -> {src}")
            for m in LINK.finditer(prose):
                target = m.group(1)
                if re.match(r"[a-z]+:", target):
                    continue
                dest = (p.parent / target).resolve()
                if dest.exists():
                    continue
                if dest.parent.exists():
                    errors.append(f"{where}: broken link -> {target}")
                else:
                    warnings.append(f"{where}: link into an unpublished folder -> {target}")
    if ASSETS.exists():
        for f in sorted(ASSETS.rglob("*")):
            if not f.is_file() or f.name == "README.md":
                continue
            rel = f.relative_to(ROOT).as_posix()
            if f.suffix.lower() not in IMAGE_EXT:
                errors.append(f"{rel}: not an image file")
            elif f.stat().st_size > IMAGE_MAX_KB * 1024:
                errors.append(f"{rel}: {f.stat().st_size // 1024} KB is over {IMAGE_MAX_KB} KB (crop or shrink it)")
            if f.resolve() not in used_assets and f.parent.name != "og":   # og/ = share cards used by prerender.mjs
                warnings.append(f"{rel}: not used by any page")
    sys.path.insert(0, str(ROOT / "tools"))
    import build_index  # compare the indexes with what build_index.py would write now
    pages = [build_index.page(q) for q in build_index.listed()]
    for name, want in (("search-index.js", [q for q in pages if q["area"] != "verse-api"]),
                       ("search-index-api.js", [q for q in pages if q["area"] == "verse-api"])):
        idx = ROOT / name
        if not idx.exists():
            errors.append(f"{name} is missing (run tools/build_index.py)")
            continue
        data = json.loads(idx.read_text(encoding="utf-8").split("=", 1)[1].rstrip().rstrip(";"))
        if data["pages"] != want:
            errors.append(f"{name} is out of date (run tools/build_index.py)")
    return errors, warnings


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--strict", action="store_true")
    args = ap.parse_args()
    errors, warnings = check()
    for e in errors:
        print("ERROR  ", e)
    for w in warnings:
        print("warning", w)
    print(f"{len(errors)} error(s), {len(warnings)} warning(s)")
    return 1 if errors or (args.strict and warnings) else 0


if __name__ == "__main__":
    sys.exit(main())
