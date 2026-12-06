# Changelog

## v0.1.0 (unreleased)
- First structure: README / AGENTS / CONVENTIONS in English and Japanese, offline search GUI (`search.html`), index builder and mechanical checks.
- GitHub Pages: workflow that checks the pages and deploys the search GUI (`tools/build_site.py`).
- Added category `uefn/01_VerseLanguage` (Verse language, 33 pages) in both languages.
- Added category `uefn/02_SceneGraphDesign` (Scene Graph design, 34 pages) in both languages.
- Complete code samples that pass the Verse type checker (marked "type-checked, v44.00"), with "in this case" variants; other snippets are marked as fragments or bad examples.
- Added the Verse API reference (`verse-api/`, 3,137 pages per language) and a separate search index for it.
- Added categories `uefn/03_UI_Presentation` (33 pages), `uefn/04_Gameplay_Platform` (32 pages) and `uefn/05_Tooling_AIWorkflow` (39 pages) in both languages.
- Offline zip edition: unzip and open `index.html`; Verse API pages load without a server.
- AI use: Claude Code plugin (`.claude-plugin/`, `skills/uefn-knowledge/`), claude.ai skill zips (`tools/build_skill.py`) and a command-line search (`tools/search.py`).
