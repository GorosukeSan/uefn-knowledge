# Writing conventions

English | [日本語](CONVENTIONS.ja.md)

Every page in this repository follows the same shape, so that both people and AI agents can tell **what happens and how to fix it**.

## Languages and folders
- `knowledge/ja/` and `knowledge/en/` mirror each other: same relative paths, same file names. Japanese is the original; English is its translation. When content changes, both are updated together.
- One topic per file. Every folder has an `_Index.md` (table of contents with one-line summaries).

## Page shape
```markdown
# <Title: what this page is about, in one line>

> Summary: <symptom, cause and fix in 1–3 sentences, including searchable terms such as error numbers and API names>
> Applies to: UEFN v44.00

## Problem / Background
## Solution
### 1. <what to do>
## Anti-patterns
## Related
```
- The Japanese pages use `要約:` `対象:`, a conversational style that shows the code first, headings chosen per page, and the closing section `## 関連`. They hold the same facts as the English page, in a different order. Numbered headings keep the same numbers in both languages.
- "Applies to" is the UEFN version the page was last checked against. Newer versions may behave differently.
- Names in code samples (`MyComponent`, `Progress`, …) are generic names that describe a role. They do not come from a real project.

## Stating facts
- State what is supported as plain fact. No markers such as "Verified" or "Unverified", and no disclaimers.
- Support means one of: a result from running it in UEFN, a declaration in the digest, or Epic's official documentation. Anything else is left out.
- When something depends on a version or a condition, say so in the sentence ("in the v44.10 digest", "in a v43.10 session").
- When something is known to happen but the condition is not known, write that it can happen.
- When sources disagree, give both with where they come from, and recommend a way that works either way.

## Code samples
- A complete sample starts with `using` and shows where the code lives (component, class, function), who calls it, and how the caller uses the result. It can be pasted as a single file.
- `(type-checked, v44.00)` means the sample passed the Verse type checker (it does not prove runtime behaviour in UEFN).
- A block that does not start with `using` is an excerpt for explanation; one starting with `# NG:` is a bad example that causes an error or a bug.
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
- Plans for versions that are not out yet, or anything based on information that is not public
- Quotations of Unreal Engine source code (mechanisms are explained in our own words). The UE6 development branch is covered only in `ue6/` and `verse-language/`; the "Applies to" line shows that UEFN may behave differently
- Long quotations of Epic Games' material (API declarations: only the few lines needed)
