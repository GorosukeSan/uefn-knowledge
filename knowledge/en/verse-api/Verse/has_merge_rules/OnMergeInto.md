# has_merge_rules.OnMergeInto

> Summary: has_merge_rules.OnMergeInto
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
OnMergeInto<public>(TargetEntity:entity, MergeAmount:int)<transacts>:void = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Attach has_merge_rules to own side and MergeInto → amount of OnMergeInto` → `ok OnMergeInto amount=2`

## Specification
- The merged amount is passed to the implementation on your own component (UEFN editor record: `ok OnMergeInto amount=2`).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

using { /Verse.org/Simulation }

# 合流した量を数える
merge_counter := class<final_super>(component, has_merge_rules):
    var Merged:int = 0
    OnMergeInto<override>(TargetEntity:entity, MergeAmount:int)<transacts>:void =
        set Merged += MergeAmount
```
