# navigation_path_start_non_navigable_error

> Summary: There is currently no navigable point at the start.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Navigation`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
@experimental
# There is currently no navigable point at the start.
navigation_path_start_non_navigable_error<public> := class<computes><epic_internal>(navigation_path_error):
```

- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Behavior in the editor
(Unverified)

## Specification
- UEFN editor record: with the player entity as `Instigator`, finding a path 400cm forward from the feet gave this type (`error=start_non_navigable`). That level has no navmesh.
- UEFN editor record: this type whether `Instigator` is a non-character entity, the start is 50m up in the air, or 1km away (off the floor). This is the only error that appeared in the editor.

## Example
```verse
using { /Verse.org/Navigation }
using { /Verse.org/SpatialMath }
using { /Verse.org/SceneGraph }

Is(E:navigation_path_error):logic =
    if (navigation_path_start_non_navigable_error[E]) then true else false
```
