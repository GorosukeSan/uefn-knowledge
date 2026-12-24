# has_merge_rules.AllowMergeInto

> Summary: has_merge_rules.AllowMergeInto
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
AllowMergeInto<public>(TargetEntity:entity)<decides><reads>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- v44.00: `Attach has_merge_rules (Allow=true / false) on its own side and CanMergeInto` → `allow=ok deny=fail`

## Specification
- `CanMergeInto` succeeded if the implementation on your own component was `true` (success) and failed if it was `false` (failure) (UEFN editor record: `allow=ok deny=fail`).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

using { /Verse.org/Simulation }

# Allow merging only between entities with the same parent
same_parent_rules := class<final_super>(component, has_merge_rules):
    AllowMergeInto<override>(TargetEntity:entity)<decides><reads>:void =
        Entity.GetParent[] = TargetEntity.GetParent[]
```
