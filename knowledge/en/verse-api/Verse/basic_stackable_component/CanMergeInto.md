# basic_stackable_component.CanMergeInto

> Summary: Succeeds if this entity can be merged into the target entity. Merging an entity with itself will always fail.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Succeeds if this entity can be merged into the target entity. Merging an entity with itself will always fail.
CanMergeInto<override>(TargetEntity:entity)<decides><reads>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Overriding base functions

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Default with default / a partner with a different split_prefab_type / the reverse direction / a partner filled to the limit` → `sameDefault=ok toOtherPrefab=fail otherToA=fail fullTarget=ok`

## Specification
- Between defaults (both `split_prefab_type = entity`) it succeeds; it fails toward one with a different prefab type, and also the reverse direction (UEFN editor record: `sameDefault=ok toOtherPrefab=fail otherToA=fail`).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 2 つの stackable が互いに合流可能か
Compatible(A:stackable_component, B:stackable_component)<reads>:logic =
    if (A.CanMergeInto[B.Entity], B.CanMergeInto[A.Entity]) then true else false
```
