# Using assets from a separately managed folder in Verse (expose with a module declaration, do not move)

> Summary: When an asset you want to reference from Verse lives in a separately managed folder and `using` it gives error 3593, this is how to expose it with a module declaration directly under Content without moving the asset.
> Applies to: UEFN v43.00

## Problem / Background
- Up to v42: a module of assets outside the Verse folder is internal by default, and `using` it gives 3593 (Invalid access of internal module) ([04_Gameplay_Platform/VerseFileNamingAndAssetModules](../04_Gameplay_Platform/VerseFileNamingAndAssetModules.md) and [01_VerseLanguage/NameResolutionAndModules](../01_VerseLanguage/NameResolutionAndModules.md) are treated the same way).
- The v43.00 release notes say a module that holds reflected assets is visible from the whole project (same premise as item 6 of [02_SceneGraphDesign/SystemKitFolderConvention](../02_SceneGraphDesign/SystemKitFolderConvention.md)).
- If 3593 appears, expose the asset with a module declaration without moving it. If the asset is visible anyway, the declaration does no harm.
- Once exposed, it can collide with same-named assets in other folders or with your own names.
- Moving or copying assets into a Verse folder shifts level references and updates on the original folder's side.

## Solution
- First check with BuildAll whether `using` / a qualified reference alone works. Only when 3593 appears (or when maintaining a v42 or earlier project), create one dedicated .verse file directly under Content and declare nested `<public>` modules only for the hierarchy you need. Leave the referencing side in a comment.

```verse
# fragment
# Referenced by: a presentation component (icons)
ExternalAssets<public> := module:
    UI<public> := module:
        Icons<public> := module {}
```
- Make the module names the same spelling and hierarchy as the real folders under Content (`ExternalAssets` / `UI` / `Icons` above are examples). Nested module declarations with empty bodies are enough (write the innermost one as `module {}`).
- Watch out for same-named assets in other folders (tell them apart by module path).
- Keep assets used from Verse together in the Verse folder and do not add more of these openings.
- If names collide, add a qualifier (module path). Also check whether an existing `<public>` module declaration is the cause of the collision.

## Anti-patterns
- Moving or copying assets just to make 3593 disappear.
- Widening the public scope too far and polluting the namespace of the whole project.

## Related
- [02_SceneGraphDesign/SystemKitFolderConvention](../02_SceneGraphDesign/SystemKitFolderConvention.md)
