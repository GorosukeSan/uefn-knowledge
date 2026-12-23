# navigation_path_destination_non_navigable_error

> Summary: There is currently no navigable point at the destination.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Navigation`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
@experimental
# There is currently no navigable point at the destination.
navigation_path_destination_non_navigable_error<public> := class<computes><epic_internal>(navigation_path_error):
```

- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Behavior in the editor
(Unverified)

## Specification
- UEFN editor record: when the destination was 50m up in the air, what was returned in the editor was `start_non_navigable` (the start-side error). This type has not appeared in the editor.
- It should appear when there is a navigable place at the start and none only at the destination (from the digest description; not verified in the editor). In a level without a navmesh, the start check fails first.

## Example
```verse
using { /Verse.org/Navigation }
using { /Verse.org/SpatialMath }
using { /Verse.org/SceneGraph }

Is(E:navigation_path_error):logic =
    if (navigation_path_destination_non_navigable_error[E]) then true else false
```
