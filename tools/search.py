"""Search the knowledge base from the command line (for people and AI agents).

    python tools/search.py "3512 suspends"            English pages, best matches first
    python tools/search.py --lang ja "失敗 ロールバック"   Japanese pages
    python tools/search.py --api FindSweepHits         only the Verse API reference
    python tools/search.py --no-api weak_map           only the know-how pages
    python tools/search.py --in title race            titles only (also: head = titles and headings, name = function names)
    python tools/search.py --exact Last                whole words only
    python tools/search.py -n 20 --json "camera"       more results, as JSON

Mixed words are split ("Last関数" is searched as Last), and API pages are found by the names of their functions.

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
import unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def load(name: str) -> list[dict]:
    p = ROOT / name
    if not p.exists():
        return []
    text = p.read_text(encoding="utf-8")
    return json.loads(text[text.index("{"):].rstrip().rstrip(";"))["pages"]


MEMBER = re.compile(r"^\s*(?:\(.*\)\.|\([^()\s]*:\))?(?:var(?:<[^>]*>)*\s+)?([A-Za-z_]\w*)<")
JA = "\u3041-\u30ff\u3400-\u9fff々"
KIND = set("関数 メソッド メンバー 変数 定数 型 クラス 構造体 文 一覧 api function functions method methods member variable".split())
FILLER = set("使い方 書き方 やり方 方法 とは 意味 説明 について usage how to use what is the a an of in with".split())
HEAD = re.compile("^(?:(?:から|まで|で|に|と)[はのも](?=[ァ-ヶ一-鿿]|$)|から|まで|って|を|は|が|で|に|と|も|の)")
TAIL = re.compile("(?<=[ァ-ヶー一-鿿々])(?:から|を|は|が|で|に|と|も|の)$")
KANA = {c: c - 0x60 for c in range(ord("ァ"), ord("ヶ") + 1)}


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
                      "names": [m.group(1) for m in map(MEMBER.match, lines) if m] if api else [],
                      "index": md.name in ("_Index.md", "README.md"), "lines": lines})
    return pages


def norm(s: str) -> str:
    return unicodedata.normalize("NFKC", s).lower().translate(KANA)


def count(hay: str, needle: str) -> int:
    c, k = 0, 0
    while c < 6:
        k = hay.find(needle, k)
        if k < 0:
            break
        c, k = c + 1, k + len(needle)
    return c


def parse(q: str) -> list[str]:
    q = unicodedata.normalize("NFKC", q).lower()
    whole = [norm(x.strip()) for x in re.findall(r'"([^"]*)"', q) if x.strip()]
    words = []
    for w in re.sub(r'"[^"]*"|"', " ", q).split():
        parts = re.findall(f"[{JA}]+|[^{JA}]+", w)
        if len(parts) > 1 and any(re.search(r"[a-z]{2}|\d{4}", x) for x in parts):
            for i, x in enumerate(parts):
                if not x.isascii():
                    x = HEAD.sub("", x) if i and x != "とは" else x
                    parts[i] = TAIL.sub("", x) if i < len(parts) - 1 else x
        else:
            parts = [w]
        for x in (y for x in parts for y in x.split("を")):
            y = re.sub(r"[\[({][\])}]*$", "", x) or x
            words += y.split(".") if re.fullmatch(r"[a-z_]\w*(\.[a-z_]\w*)+", y) else [y]
    words = [x for x in words if x]
    rest = [x for x in words if x not in FILLER]
    main = [x for x in rest if x not in KIND]
    return list(dict.fromkeys(whole + [norm(x) for x in (main if main or whole else rest or words)]))


def at(hay: str, t: str, exact: bool) -> float:
    """1 when `t` stands as a word of its own, .5 inside a longer word, 0 when it is not there."""
    if t not in hay:
        return 0
    c = "a-z0-9_" if exact else "a-z0-9"
    left, right = (f"(?<![{c}])" if re.match(f"[{c}]", t) else ""), (f"(?![{c}])" if re.search(f"[{c}]$", t) else "")
    return 1 if re.search(left + re.escape(t) + right, hay) else 0 if exact else 0.5


def score(d: dict, t: str, scope: str = "", exact: bool = False) -> float:
    s = 0.0
    if scope != "name":
        s += 10 * at(d["t"], t, exact)
        if scope != "title":
            s += 6 * at(d["h"], t, exact)
        if not scope:
            s += 5 * at(d["s"], t, exact)
            if at(d["b"], t, exact):
                s += 1 + count(d["b"], t) * 0.4
    if d["t"] == t or d["t"].endswith("." + t):
        s += 15
    if scope in ("", "name"):
        s += 22 if t in d["n"] else 0 if exact or len(t) < 3 else max((5 if n.startswith(t) else 2.5 for n in d["n"] if t in n), default=0)
    return s


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("query", nargs="+")
    ap.add_argument("--lang", choices=["en", "ja", "all"], default="en")
    g = ap.add_mutually_exclusive_group()
    g.add_argument("--api", action="store_true", help="only the Verse API reference")
    g.add_argument("--no-api", action="store_true", help="only the know-how pages")
    ap.add_argument("--in", dest="scope", choices=["title", "head", "name"], default="", help="where to look (default: everything)")
    ap.add_argument("--exact", action="store_true", help="whole words only")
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
    terms = parse(" ".join(a.query))
    hits = []
    for p in pages:
        if a.lang != "all" and p["lang"] != a.lang:
            continue
        d = {"t": norm(p["title"]), "h": norm(" ".join(p.get("headings", []))), "s": norm(p.get("summary", "")), "n": {norm(n) for n in p.get("names", [])},
             "b": norm("\n".join(p["lines"]) if "lines" in p else p.get("text", ""))}
        total, matched = 0.0, 0
        for t in terms:
            s = score(d, t, a.scope, a.exact)
            if s:
                total, matched = total + s, matched + 1
        if not matched:
            continue
        if p.get("index"):
            total *= 0.6                      # tables of contents rank below topic pages
        full = matched == len(terms)
        hits.append((total * (1 if full else 0.25 * matched / len(terms)), full, p))
    if a.exact or a.scope or sum(1 for h in hits if h[1]) >= 3:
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
