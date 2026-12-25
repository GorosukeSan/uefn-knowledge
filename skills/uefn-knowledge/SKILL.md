---
name: uefn-knowledge
description: Solve UEFN / Verse problems from a reviewed bilingual knowledge base. Use for Verse compile errors, Scene Graph, UI, devices, save data, MCP and Python editor work.
---

# UEFN / Verse knowledge

A reviewed knowledge base for Unreal Editor for Fortnite (UEFN) and Verse: problem-solving pages
(symptom → cause → fix, with type-checked samples) and a per-function Verse API reference. Every page
has an English and a Japanese version at the same path under `knowledge/en/` and `knowledge/ja/`.

Base folder: `${CLAUDE_PLUGIN_ROOT}` (below, `knowledge/...` and `tools/...` are relative to it).

## When to use
- A Verse build error (an error number such as 3512, 3506, 3593) or a warning.
- How to write or structure something in Verse / Scene Graph (components, events, lifecycle, concurrency, failure and transactions).
- UI (UMG, Verse-only UI), cameras, input, audio, VFX; devices, players, items, health, NPCs, save data, publishing, version migration.
- Driving the UEFN editor with MCP or Python, safe build / save / revision-control steps.
- What a Verse keyword, type, operator or specifier does and how to write it.
- Unreal Engine 6 development branch: Scene Graph, PCG, Dataflow, plugins.
- One API's exact declaration, whether it can fail, and what it did in the editor.

## How to answer
1. **Use the user's language**: `knowledge/ja/` for Japanese, otherwise `knowledge/en/`.
2. **Find pages** (pick one):
   - Search: `python "${CLAUDE_PLUGIN_ROOT}/tools/search.py" --lang en "3512 suspends"` (or `python3`). Options: `--lang ja`, `--api` (API reference only), `--no-api` (know-how only), `--in title` / `--in head` / `--in name` (titles only, titles and headings, function names), `--exact` (whole words only), `-n 20`, `--json`. Only the Python standard library is needed.
   - Or grep: `grep -ril "3512" "${CLAUDE_PLUGIN_ROOT}/knowledge/en/uefn"`.
   - Or browse: `knowledge/en/README.md` ("where to start" table) and each category's `_Index.md`.
   - One API: `knowledge/en/verse-api/<package>/<type>/README.md`, e.g. `knowledge/en/verse-api/Verse/entity/README.md`. Functions with more to say have their own page in the same folder; the rest are in the table on the type page.
   - An error message from a log: `knowledge/en/uefn/05_Tooling_AIWorkflow/ErrorLogIndex.md`. No error but wrong behavior: `knowledge/en/uefn/01_VerseLanguage/RuntimeSymptoms.md`.
   - A complete sample to start from (jump pad, coins, shop, waves, vote, HUD): `knowledge/en/uefn/06_Samples/`. Type-checked.
   - One Verse keyword, type, operator or specifier: `knowledge/en/verse-language/<name>.md`.
   - Unreal Engine 6 development branch (Scene Graph, PCG, Dataflow, plugins): `knowledge/en/ue6/`. A different version from UEFN: never use it as proof of what UEFN does.
3. **Read the page, header first.** `Applies to:` is the UEFN version it was checked on. If the user is on a newer version, treat the page as a strong hint and confirm names and signatures in the user's own Verse digest before relying on them.
4. **Read the version and condition in the sentence.** Pages state facts without confidence markers. "In the digest" is about the declaration, not about what happens at runtime; "in a v43.10 session" is what was seen on that version. In `verse-api/`, a line starting with `v44.00:` is a result read back from UEFN. For anything the page does not state, say so and propose how to check it.
5. **"Not available as of vXX"** means exactly that. Do not say something can never be done.
6. **Code**: samples marked "type-checked, vXX.XX" compile as written on that version. blocks without that mark show a shape only; `# NG:` blocks are the wrong way. Names in samples are role names, not real APIs, unless they appear in a Declaration or are standard Verse / UEFN identifiers. Follow the page's Verse style (failure contexts, `<transacts>` / `<decides>` / `<suspends>`, no side effects in `if` conditions).
7. **Cite** the page path you used, e.g. `knowledge/en/uefn/01_VerseLanguage/FailableRollback.md`, so the user can open it.

If nothing matches, say so and fall back to general knowledge, clearly marked as not from the knowledge base.
