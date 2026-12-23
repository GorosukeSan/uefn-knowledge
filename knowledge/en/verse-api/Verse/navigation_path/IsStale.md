# navigation_path.IsStale

> Summary: Succeeds if the world along this path changed after the path was found, so the path may be out of date and a new `FindPath` call may return a different one. This is when `StaleEvent` fires. Fails if nothing along the path has changed yet.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Navigation`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
@experimental
# Succeeds if the world along this path changed after the path was found, so the path may be out of date and a new `FindPath` call may return a different one. This is when `StaleEvent` fires. Fails if nothing along the path has changed yet.
IsStale<public>()<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Compute a path → IsStale right after → place a large cube in the middle of the path → does StaleEvent arrive within 3 seconds? → IsStale` → `no path`

## Specification
- UEFN editor record: when a path between identical points succeeded, `IsStale` right after failed (`stale=f`). It is not stale right after creation.

## Example
```verse
using { /Verse.org/Navigation }
using { /Verse.org/SpatialMath }
using { /Verse.org/SceneGraph }

Refresh(Mover:entity, P:navigation_path, From:vector3, To:vector3)<transacts>:?navigation_path =
    if (P.IsStale[]):
        if (New := Mover.FindPath(From, To).GetSuccess[]):
            return option{New}
    option{P}
```
