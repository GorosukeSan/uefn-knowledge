# has_merge_rules.OnMergeInto

> Summary: has_merge_rules.OnMergeInto
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
OnMergeInto<public>(TargetEntity:entity, MergeAmount:int)<transacts>:void = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- v44.00: `Attach has_merge_rules to own side and MergeInto → amount of OnMergeInto` → `ok OnMergeInto amount=2`

## Specification
- The merged amount is passed to the implementation on your own component (UEFN editor record: `ok OnMergeInto amount=2`).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

using { /Verse.org/Simulation }

# Count the merged amount
merge_counter := class<final_super>(component, has_merge_rules):
    var Merged:int = 0
    OnMergeInto<override>(TargetEntity:entity, MergeAmount:int)<transacts>:void =
        set Merged += MergeAmount
```
