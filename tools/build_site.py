"""Assemble the static site for GitHub Pages (or any static host) into one folder.

    python tools/build_site.py _site
    python tools/build_site.py _site --zip dist/uefn-knowledge-vX.Y.Z.zip   offline edition (open index.html directly)

The site is the search GUI as index.html plus its index, the Markdown pages (so that
"view source" links and direct links to .md files work) and the top-level documents.
Run tools/build_index.py first.
"""
from __future__ import annotations

import json
import shutil
import sys
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FILES = ["search-index.js", "search-index-api.js", "README.md", "README.ja.md", "AGENTS.md", "CONVENTIONS.md", "CONVENTIONS.ja.md", "LICENSE"]


LOCAL_README = """UEFN / Verse knowledge - offline edition

Open index.html in a browser (double-click). No server or install is needed.
Search, the know-how pages and the Verse API reference all work offline.
The newest version is on GitHub Pages; this zip is a snapshot of version {version}.

UEFN / Verse ナレッジ - オフライン版

index.html をブラウザで開く（ダブルクリック）だけで使えます。サーバーやインストールは要りません。
検索・ノウハウ・Verse API リファレンスはすべてオフラインで動きます。
最新版は GitHub Pages にあります。この zip は {version} の時点のものです。
"""


OUTPUT_DIRS = {"_site", "_offline", "dist"}            # folders inside the repository that may be deleted and rebuilt
PUBLISHED_EXT = {".md", ".png", ".jpg", ".jpeg", ".webp", ".gif", ".svg"}


def only_published(folder: str, names: list[str]) -> list[str]:
    """copytree の ignore: 公開する種類のファイルとフォルダだけを写す（手元のメモや OS のファイルを入れない）。"""
    return [n for n in names if not (Path(folder) / n).is_dir() and Path(n).suffix.lower() not in PUBLISHED_EXT]


CSP = ("<meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'self'; script-src 'self' 'unsafe-inline'; "
       "style-src 'self' 'unsafe-inline'; img-src 'self' data:; object-src 'none'; base-uri 'none'; form-action 'none'\">")


def write_page_scripts(out: Path) -> int:
    """API ページ（索引に本文を持たないページ）を <script> で読める .js にする。ファイルを直接開いたときに使う。"""
    n = 0
    for md in (out / "knowledge").glob("*/verse-api/**/*.md"):
        rel = md.relative_to(out / "knowledge").as_posix()
        body = json.dumps(md.read_text(encoding="utf-8"), ensure_ascii=False).replace("</", "<\\/")   # </script> で切れないように
        md.with_name(md.name + ".js").write_text(f"window.__PAGE({json.dumps(rel)},{body});\n", encoding="utf-8")
        n += 1
    return n


def make_zip(out: Path, zip_path: Path) -> None:
    version = (ROOT / "VERSION").read_text(encoding="utf-8").strip()
    (out / "README_OFFLINE.txt").write_text(LOCAL_README.format(version=version), encoding="utf-8")
    pages = write_page_scripts(out)
    zip_path.parent.mkdir(parents=True, exist_ok=True)
    zip_path.unlink(missing_ok=True)
    top = zip_path.stem
    with zipfile.ZipFile(zip_path, "w", zipfile.ZIP_DEFLATED, compresslevel=9) as z:
        for f in sorted(out.rglob("*")):
            if f.is_file():
                z.write(f, f"{top}/{f.relative_to(out).as_posix()}")
    print(f"{pages} API page scripts, zip -> {zip_path} ({zip_path.stat().st_size // 1024} KB)")


def main() -> int:
    args = sys.argv[1:]
    zip_path = None
    if len(args) == 3 and args[1] == "--zip":
        zip_path = Path(args[2]).resolve()
        args = args[:1]
    if len(args) != 1:
        print(__doc__)
        return 2
    out = Path(args[0]).resolve()
    # the folder is deleted and rebuilt, so only allow a new folder or one inside the repository
    if out == ROOT or out in ROOT.parents or (out.exists() and ROOT not in out.parents)             or (ROOT in out.parents and out.relative_to(ROOT).parts[0] not in OUTPUT_DIRS):
        raise SystemExit(f"refusing to replace {out}: give a new folder, or one of {sorted(OUTPUT_DIRS)} inside the repository")
    if out.exists():
        shutil.rmtree(out)
    out.mkdir(parents=True)
    html = (ROOT / "search.html").read_text(encoding="utf-8")
    if not zip_path:   # the hosted site gets a Content-Security-Policy; the offline zip runs from file://, where 'self' is unreliable
        html = html.replace("<head>", "<head>\n" + CSP, 1)
    for name in ("index.html", "search.html"):   # search.html keeps old links working
        (out / name).write_text(html, encoding="utf-8")
    for name in FILES:
        shutil.copy2(ROOT / name, out / name)
    shutil.copytree(ROOT / "knowledge", out / "knowledge", ignore=only_published)
    if (ROOT / "assets").exists():
        shutil.copytree(ROOT / "assets", out / "assets", ignore=only_published)
    (out / ".nojekyll").write_text("", encoding="utf-8")       # serve _Index.md as is
    n = sum(1 for _ in out.rglob("*") if _.is_file())
    print(f"{n} files -> {out}")
    if zip_path:
        make_zip(out, zip_path)
    return 0


if __name__ == "__main__":
    sys.exit(main())
