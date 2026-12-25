# UEFN / Verse field notes

English | [日本語](README.ja.md)

Problem-solving notes for **UEFN (Unreal Editor for Fortnite)** and the **Verse** language: what goes wrong, why, and how to fix it. Every page is written in both Japanese and English and states which UEFN version it was checked against and how sure we are.

> This is an **unofficial** project. It is not affiliated with or endorsed by Epic Games. Verse, Unreal Engine, UEFN and Fortnite are trademarks or property of Epic Games. The notes were checked in the author's own environment and may change with UEFN updates.

## How to find what you need

| You want to… | Go to |
|---|---|
| Search by keyword, error number or API name (typos are tolerated; the results can be narrowed to titles, headings or function names, and to exact matches) | [knowledge.gorosuke.net](https://knowledge.gorosuke.net/), or the **offline zip** (unzip, then double-click `index.html`; no server or network needed). In a clone, `search.html` finds the know-how pages offline; opening Verse API pages needs `python -m http.server` |
| Browse by topic | [knowledge/en/README.md](knowledge/en/README.md) (日本語: [knowledge/ja/README.md](knowledge/ja/README.md)) |
| Understand the page format | [CONVENTIONS.md](CONVENTIONS.md) |
| Let an AI assistant solve problems with it | [Use with AI](#use-with-ai) (Claude Code plugin, claude.ai skill, or [AGENTS.md](AGENTS.md) for any agent) |

## What is inside

| Area | Contents | Status |
|---|---|---|
| `knowledge/*/uefn/01_VerseLanguage` | Verse language: failure contexts and rollback, effect specifiers, concurrency, events, persistence, type design, compile error numbers, version migration | Published |
| `knowledge/*/uefn/02_SceneGraphDesign` | Scene Graph design: entity / component structure, lifecycle, event delivery, runtime construction | Published |
| `knowledge/*/uefn/03_UI_Presentation` | UI and presentation: UMG, Verse-only UI, input, cameras, animation, audio, VFX and rendering | Published |
| `knowledge/*/uefn/04_Gameplay_Platform` | Gameplay and platform: players and rounds, health, items, devices, NPCs, save data, publishing, version migration | Published |
| `knowledge/*/uefn/05_Tooling_AIWorkflow` | Tooling and AI workflow: UEFN MCP, Python editor automation, build / save / revision-control safety, working with AI | Published |
| `knowledge/*/uefn/06_Samples` | Samples: Verse you can copy (movement, coins and items, game flow, gimmicks, HUDs, reusable parts) | Published |
| `knowledge/*/verse-language` | Verse language items: one page per type, syntax or specifier | Published |
| `knowledge/*/ue6` | UE6 development branch: Scene Graph, PCG, Dataflow, plugins | Published |
| `knowledge/*/verse-api` | Verse API reference: one page per type, with extra pages for functions that need them (when and how to use it, notes, declaration, observed behaviour) | Published |
| `knowledge/*/uefn-reference` | Material nodes and Niagara modules, one page each | In preparation |

## Use with AI

- **Claude Code** (plugin with a skill that searches and cites these pages):
  ```
  /plugin marketplace add GorosukeSan/uefn-knowledge
  /plugin install uefn-knowledge@uefn-knowledge
  ```
- **claude.ai / Claude Desktop**: download [uefn-knowledge-skill-en.zip](https://knowledge.gorosuke.net/downloads/uefn-knowledge-skill-en.zip) (Japanese: `-ja`) and upload it under Settings → Capabilities → Skills.
- **Any other agent**: clone the repository and point it at [AGENTS.md](AGENTS.md). `python tools/search.py "3512 suspends"` (`--lang ja`, `--api`, `--in title`, `--exact`, `--json`) gives ranked page paths with only the Python standard library.

## Repository layout

```
README.md / README.ja.md      this file
AGENTS.md                      instructions for AI agents
CONVENTIONS.md / .ja.md        page format
search.html + search-index.js  offline search GUI (index is generated)
search-index-api.js            lighter index for the Verse API reference (pages are fetched when opened)
knowledge/ja/…  knowledge/en/… the pages (same paths in both languages)
tools/build_index.py           regenerates search-index.js and search-index-api.js
tools/check_docs.py            mechanical checks (language pairs, format, links)
tools/build_site.py            assembles the site; --zip builds the offline zip
tools/prerender.mjs            one HTML file per page with share card, sitemap (called by build_site.py, needs Node)
tools/unlisted-view.js         opens encrypted unlisted pages in the browser; the key is only in the link
tools/build_skill.py           builds the claude.ai skill zips (one per language)
tools/search.py                command-line search (for people and AI agents)
.claude-plugin/ + skills/      Claude Code plugin and its skill
.github/workflows/pages.yml    checks + GitHub Pages deployment
```

## Maintaining

```sh
python tools/build_index.py      # after editing any page
python tools/check_docs.py       # must report 0 errors before a commit
```

### Publishing the search GUI on GitHub Pages
`.github/workflows/pages.yml` rebuilds the index, runs the checks and deploys the site on every push to `main` (pull requests are checked only). One-time setup in the repository: **Settings → Pages → Build and deployment → Source: GitHub Actions**. The site is https://knowledge.gorosuke.net/ (custom domain: Settings → Pages → Custom domain, plus a DNS CNAME `knowledge` → `gorosukesan.github.io`). The workflow also publishes `downloads/` with the offline zip and the skill zips. To build them locally: `python tools/build_site.py _site --zip dist/uefn-knowledge-offline.zip` and `python tools/build_skill.py dist`. Every page has its own share picture, drawn during the build; for a local build with them, run `npm ci --ignore-scripts --prefix tools/og` once (without it the picture of the category is used).

Versioning follows `vA.B.C` (A: pages removed or restructured so links break, B: pages added, C: fixes). See [CHANGELOG.md](CHANGELOG.md).

## License

[MIT](LICENSE). Code samples may be used freely in your own islands and tools.
