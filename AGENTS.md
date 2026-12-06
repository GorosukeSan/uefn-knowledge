# Instructions for AI agents

This repository is a knowledge base for solving UEFN / Verse problems. Use it like this:

1. **Pick one language tree** and stay in it: `knowledge/en/` (English) or `knowledge/ja/` (Japanese). They contain the same pages at the same paths, so you can switch by replacing `en/` with `ja/`.
2. **Find the page.**
   - Error number, API name or keyword: search the tree (`grep -ri "3512" knowledge/en`) or read the `_Index.md` of the category, which has one-line summaries.
   - Not sure where to start: `knowledge/en/README.md` has a "where to start for each task" table.
   - One specific API (its declaration, whether it can fail, what it did in the editor): `knowledge/en/verse-api/<package>/<type>/<Function>.md`, e.g. `knowledge/en/verse-api/Verse/entity/FindSweepHits.md`. Read the know-how pages for how to combine APIs.
3. **Read the header lines first.** `Applies to:` is the UEFN version the page was checked on. If the user is on a newer version, treat the page as a strong hint and confirm the API in the user's own Verse digest files before relying on exact names or signatures.
4. **Respect the confidence markers** (full table in [CONVENTIONS.md](CONVENTIONS.md)):
   - `Verified` → use as is.
   - `Build-verified` → types and syntax are right; runtime behaviour is not proven.
   - `Partially verified` / `Unverified` → tell the user it needs confirming, and confirm it once if you can.
   - `Disputed` → choose the approach the page recommends that works either way. Do not state either side as fact.
5. **"Not available as of vXX"** means exactly that. Check the current version before telling a user something cannot be done.
6. Names in code samples are generic role names, not real APIs to call unless they appear in a `Declaration` or are standard Verse / UEFN identifiers.

When you cite a page to a user, give its path (for example `knowledge/en/uefn/01_VerseLanguage/FailableRollback.md`) so they can open it.

---

日本語の利用者へ: 上の手順は日本語版でも同じ。`knowledge/ja/` を使い、印の意味は [CONVENTIONS.ja.md](CONVENTIONS.ja.md) を見る。
