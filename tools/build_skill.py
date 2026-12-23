"""Build skill zips for claude.ai / Claude Desktop (Settings -> Capabilities -> Skills -> upload).

    python tools/build_skill.py dist

Writes dist/uefn-knowledge-skill-en.zip and dist/uefn-knowledge-skill-ja.zip. Each zip holds one folder,
uefn-knowledge/, with SKILL.md, the conventions, tools/search.py and one language of knowledge/.
One language per zip keeps it small. The plugin for Claude Code uses the repository itself
(.claude-plugin/ and skills/uefn-knowledge/SKILL.md) and needs no build.
"""
from __future__ import annotations

import sys
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
NAME = "uefn-knowledge"


def skill_text(lang: str) -> str:
    t = (ROOT / "skills" / NAME / "SKILL.md").read_text(encoding="utf-8")
    t = t.replace("Base folder: `${CLAUDE_PLUGIN_ROOT}` (below, `knowledge/...` and `tools/...` are relative to it).",
                  f"Base folder: the folder of this SKILL.md (below, `knowledge/...` and `tools/...` are relative to it). "
                  f"This copy contains only `knowledge/{lang}/`.")
    t = t.replace('"${CLAUDE_PLUGIN_ROOT}/', '"').replace("${CLAUDE_PLUGIN_ROOT}/", "")
    assert "${" not in t, "unreplaced variable in SKILL.md"
    return t


def build(lang: str, out_dir: Path) -> Path:
    z_path = out_dir / f"{NAME}-skill-{lang}.zip"
    z_path.unlink(missing_ok=True)
    with zipfile.ZipFile(z_path, "w", zipfile.ZIP_DEFLATED, compresslevel=9) as z:
        z.writestr(f"{NAME}/SKILL.md", skill_text(lang))
        for name in ("CONVENTIONS.md", "CONVENTIONS.ja.md", "LICENSE", "tools/search.py"):
            z.write(ROOT / name, f"{NAME}/{name}")
        for f in sorted(q for q in (ROOT / "knowledge" / lang).rglob("*.md") if "extra" not in q.relative_to(ROOT / "knowledge" / lang).parts):
            z.write(f, f"{NAME}/{f.relative_to(ROOT).as_posix()}")
        for f in sorted((ROOT / "assets").rglob("*")) if (ROOT / "assets").exists() else []:
            other = ".en." if lang == "ja" else ".ja."
            if f.is_file() and other not in f.name:   # the other language's screenshots are not needed
                z.write(f, f"{NAME}/{f.relative_to(ROOT).as_posix()}")
    return z_path


def main() -> int:
    if len(sys.argv) != 2:
        print(__doc__)
        return 2
    out_dir = Path(sys.argv[1]).resolve()
    out_dir.mkdir(parents=True, exist_ok=True)
    for lang in ("en", "ja"):
        p = build(lang, out_dir)
        print(f"{p} ({p.stat().st_size // 1024} KB)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
