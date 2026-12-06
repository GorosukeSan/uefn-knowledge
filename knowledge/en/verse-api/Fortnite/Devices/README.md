# Devices (module-level functions and values)

> Summary: Devices (module-level functions and values)
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Values
| Name | Declaration | Description (digest) |
| --- | --- | --- |
| `DefaultCreativePropAsset` | `DefaultCreativePropAsset<public>:creative_prop_asset = external {}` | A default asset to be used when creating an editor-specified `creative_prop_asset` variable. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [SpawnProp](SpawnProp.md) | Spawns a `creative_prop` at the specified `Position` and `Rotation`. `Position` and `Rotation` units are in cm. The rela |
| [GetCreativeObjectsWithTag](GetCreativeObjectsWithTag.md) | DEPRECATED - use `FindCreativeObjectsWithTag` instead. Returns an array containing all creative objects which have been |
| [GetCreativeObjectsWithTags](GetCreativeObjectsWithTags.md) | DEPRECATED - use `FindCreativeObjectsWithTag` instead. Returns an array containing creative objects which have tag(s) ma |
| [FindCreativeObjectsWithTag](FindCreativeObjectsWithTag.md) | Generates a `creative_object_interface` for every creative object that has any tag of type `tag_type`. Will not find any |
