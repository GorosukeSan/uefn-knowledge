# Uniqueness of .verse file names and exposing asset modules

> Summary: Collisions of .verse file names across the whole project, and avoiding the internal-module error (3593) when using assets from other folders in Verse. Use it when adding or renaming files and adding asset references.
> Applies to: UEFN v43.00 | Confidence: Partially verified

## Problem / Background
- Having .verse files with the same basename in different folders causes a compile error.
- Up to v42: asset modules outside the Verse folder are internal by default, and `using` them gives error 3593 (Invalid access of internal module). Partially verified (the source record gives no version).
- The v43.00 release notes say a module holding reflected assets is visible from the whole project (official docs). Whether 3593 still appears in v43 and later is Unverified as of v44.00.
- When 3593 appears, expose the asset with a module declaration without moving it (see [05_Tooling_AIWorkflow/DesignerAssetModuleExposure](../05_Tooling_AIWorkflow/DesignerAssetModuleExposure.md)). Do not move or duplicate the asset.
- Moving or duplicating assets shifts level references and updates made elsewhere.

## Solution

### 1. Make file names unique across the whole project, ignoring case
- Before creating a new file, check the whole Content folder case-insensitively. Prepare a check script.
- When renaming, search all Verse and documents for references to the old name, and check until BuildAll diagnostics are empty.

### 2. Do not move assets; expose them with a module declaration directly under Content
- Within the same folder no declaration is needed. Assets in a child folder of the folder holding the `.verse` can be referenced with a **relative `using { Materials }`** (just the child folder name), and both the build and runtime passed (Verified (v43.00; build and live session)). Because no absolute path (`/<author>@fortnite.com/<project>/...`) is written, you can move the whole folder to another project without fixing Verse (use this form for distributable parts).
- The generated class of an asset is `<scoped>` to the project (v43.00 digest), so a function that takes or returns it should be `<internal>`, not `<public>` (→ 3593 (d) in [01_VerseLanguage/CompileErrorCodes](../01_VerseLanguage/CompileErrorCodes.md)).
- Put one public-facing .verse directly under Content and declare nested `X<public> := module:` only for the hierarchy you need. Leave the source of each reference in a comment.
- Beware of same-named assets in other folders. Gather engineer-managed assets in one folder, and do not add more of these public entries.

```verse
# fragment: the public-facing file directly under Content
ExternalAssets<public> := module:
    Props<public> := module:
        Meshes<public> := module {}
```

### 3. Folder names under Content become Verse modules. Do not name one the same as an identifier (Build-verified (v43.10))
- Right after creating a `Content/<name>` folder for assets, BuildAll failed with 3588 / 3532. The folder name was the same as an identifier on the Verse side (the type name or field name of a part in use), making it ambiguous. Moving the folder to another name returned it to 0 errors.
- Give asset folders names that do not clash with identifiers used in Verse (for example not a single English word but a combination such as `<purpose>Shot` or `<purpose>Assets`). When having an agent create assets, also specify the destination folder.
- The problem of placing assets in a folder with the same name as Verse code (3593) is covered in item 7 of [02_SceneGraphDesign/SystemKitFolderConvention](../02_SceneGraphDesign/SystemKitFolderConvention.md).

- Do not delete a `.verse` on disk while UEFN is open (the same pattern as renaming a folder; see anti-patterns). The editor kept the deleted file in its list and produced 3000 (`Error getting text contents of snippet`) (Build-verified (v43.10)). A trick of creating an empty file and deleting it a few seconds later to nudge the list to refresh made MCP disconnect and the editor crash (the log showed a Serial size mismatch on a Verse-class entity; presumed to be because the class definition and the level's saved data diverged during a failing build. Unverified). Delete while open via MCP or the editor, and if you deleted on disk, do not save until you confirm the build passes, and reopen UEFN ([05_Tooling_AIWorkflow/VerseBuildAndSaveSafety](../05_Tooling_AIWorkflow/VerseBuildAndSaveSafety.md)).

## Anti-patterns
- Moving or duplicating assets into the Verse folder to avoid 3593.
- Renaming a Verse folder on disk while UEFN is open (for example `Map` to `Maps`). UEFN remembers the old folder name, the build gives "Error getting text contents of snippet" (3000), and even after deleting the old location the types of the module in the new folder stayed invisible as "Unknown identifier" (3506) (Build-verified (v43.00)). Do moves and renames while open with MCP `VerseToolset.Move` (or the editor). If you changed it on disk, moving it to another new name with `VerseToolset.Move` fixed it. For files written by an AI too, writing with `VerseToolset.WriteFile` while open is reliable.
- Referencing a module in the same project with an absolute path `using { /<account>@fortnite.com/<project>/... }` (**a design mistake**). The Verse path contains the logged-in account and changes when opened under another account (item 7 of [05_Tooling_AIWorkflow/RevisionControlLoreNotes](../05_Tooling_AIWorkflow/RevisionControlLoreNotes.md)). For anything that fits inside the same project, write paths relative to the project root (`using { Lib.Systems.Player }`, `using { Game.Flow }`). Avoid `/<project>/...` too. Absolute paths are needed only for the engine's standard modules (`/Verse.org/`, `/Fortnite.com/`, `/UnrealEngine.com/`). When having an AI write code, say so in the instructions, and after it writes, grep for `@fortnite.com/` and confirm 0 hits.

## Changes in v43
- The v43.00 release notes say a module holding reflected assets is visible from the whole project, and a setting to reflect asset redirectors into Verse was added (official docs). Whether 3593 still appears in v43 and later is Unverified as of v44.00 (the public module declaration may become unnecessary, or may cause name collisions).

## Related
- [01_VerseLanguage/CompileErrorCodes](../01_VerseLanguage/CompileErrorCodes.md)
- [02_SceneGraphDesign/SystemKitFolderConvention](../02_SceneGraphDesign/SystemKitFolderConvention.md)
- [05_Tooling_AIWorkflow/VerseBuildAndSaveSafety](../05_Tooling_AIWorkflow/VerseBuildAndSaveSafety.md)
- [05_Tooling_AIWorkflow/RevisionControlLoreNotes](../05_Tooling_AIWorkflow/RevisionControlLoreNotes.md)
