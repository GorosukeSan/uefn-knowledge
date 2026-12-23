# navigation_path_invalid_instigator_error

> Summary: `Instigator` is gone or not in the scene.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Navigation`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
@experimental
# `Instigator` is gone or not in the scene.
navigation_path_invalid_instigator_error<public> := class<computes><epic_internal>(navigation_path_error):
```

- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Behavior in the editor
(Unverified)

## Specification
- UEFN editor record: even with a non-character entity (just created, not put in the scene) as `Instigator`, `start_non_navigable` was returned instead of this type. This type has not appeared in the editor.

## Example
```verse
using { /Verse.org/Navigation }
using { /Verse.org/SpatialMath }
using { /Verse.org/SceneGraph }

Is(E:navigation_path_error):logic =
    if (navigation_path_invalid_instigator_error[E]) then true else false
```
