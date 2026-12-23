# stackable_component.MergeInto

> Summary: Attempts to merge this entity into the specified entity. Fails if entities cannot be merged. If TargetAmount is specified, only that amount will try to be merged into this entity. By default, the entire stack will try to merge. If the specified amount is invalid, the merge will fail.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Attempts to merge this entity into the specified entity. Fails if entities cannot be merged.
# If TargetAmount is specified, only that amount will try to be merged into this entity. By default, the entire stack will try to merge.
# If the specified amount is invalid, the merge will fail.
MergeInto<native_callable><public>(TargetEntity:entity, ?TargetAmount:?int = external {})<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Called from native code (many of these are meant to be overridden, for example event receivers)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `MergeInto A(2) to B(3) (no amount specified)` → `ok A=0 B=5 AinScene=false`
- Partially verified (v44.00, in the editor): `MergeInto A(5) into B(1, Max3) with TargetAmount := option{1}` → `ok A=4 B=2`
- Partially verified (v44.00, in the editor): `MergeInto the full amount of A(5) to B(2, Max3) (does not all fit)` → `ok A=4 B=3`

## Specification
- Merging all of `A(2)` into `B(3)` gives `A=0 B=5`, and A is removed from the scene (UEFN editor record). Merging `A(5)` into `B(1, Max=3)` with `TargetAmount := option{1}` gives `A=4 B=2`.

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# A を B へ、最大 N 個だけ合流させる
MergeSome(A:stackable_component, B:stackable_component, N:int)<transacts>:logic =
    if (A.MergeInto[B.Entity, ?TargetAmount := option{N}]) then true else false
```
