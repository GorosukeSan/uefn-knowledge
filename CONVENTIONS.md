# Writing conventions

English | [日本語](CONVENTIONS.ja.md)

Every page in this repository follows the same shape, so that both people and AI agents can tell **what happens, how to fix it, and how sure we are**.

## Languages and folders
- `knowledge/ja/` and `knowledge/en/` mirror each other: same relative paths, same file names. Japanese is the original; English is its translation. When content changes, both are updated together.
- One topic per file. Every folder has an `_Index.md` (table of contents with one-line summaries).

## Page shape
```markdown
# <Title: what this page is about, in one line>

> Summary: <symptom, cause and fix in 1–3 sentences, including searchable terms such as error numbers and API names>
> Applies to: UEFN v44.00 | Confidence: <one of the markers below, for the page as a whole>

## Problem / Background
## Solution
### 1. <what to do>
## Anti-patterns
## Related
```
- The Japanese pages use `要約:` `対象:` `確かさ:` and `## 問題 / 背景` `## 解決策` `## アンチパターン` `## 関連`.
- "Applies to" is the UEFN version the page was last checked against. Newer versions may behave differently.
- Names in code samples (`MyComponent`, `Progress`, …) are generic names that describe a role. They do not come from a real project.

## Confidence markers
| Marker (English / Japanese) | Meaning | How a reader or agent should treat it |
|---|---|---|
| `Verified` / `確認済み` | Checked on that UEFN version in two independent ways (e.g. build + runtime result, read-back value + what is on screen) | Safe to use as is |
| `Build-verified` / `ビルドで確認` | Only compile success/failure was checked (runtime behaviour was not observed) | Use for types and syntax; confirm behaviour yourself |
| `Partially verified` / `片側だけ確認` | Checked under one condition or with one method only | Assume it holds for that case only |
| `Official docs` / `公式ドキュメント` | Stated in Epic's official documentation, not observed in the editor | Use as a source; if it disagrees with the editor, the editor wins |
| `Unverified` / `未検証` | An inference, or a single observation | Confirm it once in your own environment first |
| `Disputed` / `要確認` | Sources disagree and it is not settled (both sides are given) | Choose an approach that works either way |

Sentences without a marker are general explanations backed by one of the above, or follow the page-level confidence.

## Code samples
- A complete sample starts with `using` and shows where the code lives (component, class, function), who calls it, and how the caller uses the result. It can be pasted as a single file.
- `(type-checked, v44.00)` means the sample passed the Verse type checker (it does not prove runtime behaviour in UEFN).
- A block starting with `# fragment` is an excerpt for explanation; one starting with `# NG:` is a bad example that causes an error or a bug.
- When the right usage depends on the situation, the page splits it into `### When …` subsections, each with its own sample.

## Images
- Use an image only for what text and code cannot show (where to click in a panel, a visual difference, the result of a placement). No decorative images.
- Location: `assets/<same area path as the page>/<page name>/<name>.png` (`.webp` is fine for photo-like screens). When the screen differs by language use `<name>.ja.png` / `<name>.en.png`; otherwise both languages use the same file.
- Write `![what the image shows (alt text)](../../../../assets/...)`. Alt text is required, in the page's language. Add one line under it saying what to look at.
- Capturing: crop to the panel that matters, size and frame it so the eye goes to the point (add a box or arrow if needed). Never show account names, personal folder names, project names, work-in-progress file names or the editor version string. State in the text which version the screen is from ("v44.00 screen").
- At most 600 KB per image. Retake when the screen changes in a later version.

## Terms
- "in a live session" (ja: 実機) = observed while the island runs in a UEFN session in the Fortnite client. It is a different method from "in the editor" (the UEFN editor UI or MCP reads and writes).

## Saying "not available"
Updates change this, so always attach a version: "not available as of v44.00". Never state it as permanent.

## What we never write
- Personal names, project names, local paths, internal record numbers
- Unreleased features, or anything based on source code that is not publicly available
- Long quotations of Epic Games' material (API declarations: only the few lines needed)
