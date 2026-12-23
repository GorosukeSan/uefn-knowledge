# stackable_component.CanMergeInto

> Summary: Succeeds if this entity can be merged into the target entity. Merging an entity with itself will always fail. Note that merging should be checked in both directions!
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Succeeds if this entity can be merged into the target entity. Merging an entity with itself will always fail. Note that merging should be checked in both directions!
CanMergeInto<native_callable><public>(TargetEntity:entity)<decides><reads>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Called from native code (many of these are meant to be overridden, for example event receivers)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `CanMergeInto between basic_stackable / itself / an entity without stackable` → `AtoB=ok self=fail toPlain=fail`

## Specification
- Between `basic_stackable_component` it succeeds, with itself it fails, and with an entity without `stackable_component` it fails (UEFN editor record: `AtoB=ok self=fail toPlain=fail`).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 両方向で確かめる
CanMerge(A:stackable_component, B:stackable_component)<reads>:logic =
    if (A.CanMergeInto[B.Entity], B.CanMergeInto[A.Entity]) then true else false
```
