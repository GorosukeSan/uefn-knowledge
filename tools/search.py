"""Search the knowledge base from the command line (for people and AI agents).

    python tools/search.py "3512 suspends"            English pages, best matches first
    python tools/search.py --lang ja "失敗 ロールバック"   Japanese pages
    python tools/search.py --api FindSweepHits         only the Verse API reference
    python tools/search.py --no-api weak_map           only the know-how pages
    python tools/search.py -n 20 --json "camera"       more results, as JSON

Each result is the page path (relative to the repository root), its title, confidence line and summary.
Open the page with any file reader. Uses the same index and ranking idea as search.html (run
tools/build_index.py after editing pages); without the index files it reads the Markdown directly.
Needs only the Python standard library.
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def load(name: str) -> list[dict]:
    p = ROOT / name
    if not p.exists():
        return []
    text = p.read_text(encoding="utf-8")
    return json.loads(text[text.index("{"):].rstrip().rstrip(";"))["pages"]


def scan(api: bool) -> list[dict]:
    """索引ファイルが無いとき（Skill の zip など）は Markdown を直接読む。"""
    pages = []
    for md in sorted((ROOT / "knowledge").glob("*/**/*.md")):
        rel = md.relative_to(ROOT / "knowledge").as_posix()
        if ("/verse-api/" in rel) != api:
            continue
        lines = md.read_text(encoding="utf-8").splitlines()
        title = next((l[2:] for l in lines if l.startswith("# ")), md.stem)
        quote = [l[1:].strip() for l in lines[:6] if l.startswith(">")]
        pages.append({"path": rel, "lang": rel.split("/")[0], "title": title,
                      "summary": quote[0].split(":", 1)[-1].strip() if quote else "",
                      "applies": quote[1] if len(quote) > 1 else "",
                      "headings": [l[3:] for l in lines if l.startswith("## ")],
                      "index": md.name in ("_Index.md", "README.md"), "lines": lines})
    return pages


def norm(s: str) -> str:
    return s.lower()


def count(hay: str, needle: str) -> int:
    c, k = 0, 0
    while c < 6:
        k = hay.find(needle, k)
        if k < 0:
            break
        c, k = c + 1, k + len(needle)
    return c


def score(d: dict, t: str) -> float:
    s = 0.0
    if t in d["t"]:
        s += 10
    if d["t"] == t or d["t"].endswith("." + t):
        s += 15
    if t in d["h"]:
        s += 6
    if t in d["s"]:
        s += 5
    c = count(d["b"], t)
    if c:
        s += 1 + c * 0.4
    return s


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("query", nargs="+")
    ap.add_argument("--lang", choices=["en", "ja", "all"], default="en")
    g = ap.add_mutually_exclusive_group()
    g.add_argument("--api", action="store_true", help="only the Verse API reference")
    g.add_argument("--no-api", action="store_true", help="only the know-how pages")
    ap.add_argument("-n", type=int, default=10, help="number of results (default 10)")
    ap.add_argument("--json", action="store_true")
    a = ap.parse_args()

    pages = []
    if not a.api:
        pages += load("search-index.js") or scan(api=False)
    if not a.no_api:
        pages += load("search-index-api.js") or scan(api=True)
    if not pages:
        print("no pages found under knowledge/", file=sys.stderr)
        return 2
    terms = [t for t in re.split(r"[\s　]+", norm(" ".join(a.query))) if t]
    hits = []
    for p in pages:
        if a.lang != "all" and p["lang"] != a.lang:
            continue
        d = {"t": norm(p["title"]), "h": norm(" ".join(p.get("headings", []))), "s": norm(p.get("summary", "")),
             "b": norm("\n".join(p["lines"]) if "lines" in p else p.get("text", ""))}
        total, matched = 0.0, 0
        for t in terms:
            s = score(d, t)
            if s:
                total, matched = total + s, matched + 1
        if not matched:
            continue
        if p.get("index"):
            total *= 0.6                      # tables of contents rank below topic pages
        full = matched == len(terms)
        hits.append((total * (1 if full else 0.25 * matched / len(terms)), full, p))
    if sum(1 for h in hits if h[1]) >= 3:
        hits = [h for h in hits if h[1]]
    hits.sort(key=lambda h: -h[0])
    out = [{"path": "knowledge/" + p["path"], "title": p["title"], "applies": p.get("applies", ""),
            "summary": p.get("summary", ""), "score": round(sc, 1)} for sc, _, p in hits[: a.n]]
    if a.json:
        print(json.dumps(out, ensure_ascii=False, indent=1))
        return 0
    if not out:
        print("no match")
        return 1
    for r in out:
        print(f"{r['path']}\n  {r['title']}\n  {r['applies']}\n  {r['summary'][:200]}\n")
    return 0


if __name__ == "__main__":
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    sys.exit(main())
