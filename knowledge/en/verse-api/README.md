# Verse API reference

> Summary: One page per type and function of the UEFN Verse API (`/Fortnite.com`, `/UnrealEngine.com`, `/Verse.org`). Each page has the declaration (digest) and what follows from it, plus behaviour and notes observed in the editor.
> Applies to: UEFN v44.00

## How to find things
- Search by function or type name (e.g. `GetComponent`, `weak_map`, `TeleportTo`). In the search page you can narrow to the "verse-api" category.
- Browse by package: [Fortnite](Fortnite/README.md) (`/Fortnite.com`), [UnrealEngine](UnrealEngine/README.md) (`/UnrealEngine.com`), [Verse](Verse/README.md) (`/Verse.org`).
- For "how do I build this" and "why does this not work", read the know-how pages first ([uefn](../uefn/01_VerseLanguage/_Index.md)). This reference is for checking the facts about one API.

## Reading a page
- **Declaration**: taken as is from the v44.00 digest (the API declarations Epic publishes). The comments are Epic's descriptions.
- **Properties (from the declaration)**: what follows mechanically from the specifiers (`<decides>`, `<transacts>`, `<suspends>` …): where it can be called from, and whether it can fail.
- **Behavior in the editor / Notes**: results from running it in UEFN. The `v44.00` and so on at the start of a line is the version it ran on. Left of `→` is the operation, right is the value read back.
- Pages without a "Behavior in the editor" section are based on the declaration and Epic's description.
- Observed results belong to the version they were checked on. Newer versions may behave differently.
