# has_merge_rules

> Summary: Merge Rules Interface. Implemented by components that want to participate in entity mergeability checks.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Merge Rules Interface. Implemented by components that want to participate in entity mergeability checks.
has_merge_rules<public> := interface<unique>:
    AllowMergeInto<public>(TargetEntity:entity)<decides><reads>:void = external {}

    OnMergeInto<public>(TargetEntity:entity, MergeAmount:int)<transacts>:void = external {}
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [AllowMergeInto](AllowMergeInto.md) |  |
| [OnMergeInto](OnMergeInto.md) |  |

## Specification
- In the UEFN editor, `CanMergeInto` succeeded when `AllowMergeInto` of the implementation on your own component returned `true`, and failed with `false` (UEFN editor record). The merged amount was passed to `OnMergeInto` (`amount=2`).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

using { /Verse.org/Simulation }

# 「ロック中」の entity は合流させない component
lock_rules := class<final_super>(component, has_merge_rules):
    var Locked:logic = true
    AllowMergeInto<override>(TargetEntity:entity)<decides><reads>:void =
        Locked = false
```
