# navigation_path_error

> Summary: Why `FindPath` returned no path. Each subclass is one reason.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Navigation`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
@experimental
# Why `FindPath` returned no path. Each subclass is one reason.
navigation_path_error<public> := class<abstract><computes><castable><epic_internal>:
```

- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Specification
- UEFN editor record: in a level without a navmesh only `start_non_navigable` appeared. `invalid_instigator` and `destination_non_navigable` have not appeared in the editor.

## Example
```verse
using { /Verse.org/Navigation }
using { /Verse.org/SpatialMath }
using { /Verse.org/SceneGraph }

# Turn the failure reason into text
Reason(E:navigation_path_error):string =
    if (navigation_path_start_non_navigable_error[E]):
        "start"
    else if (navigation_path_destination_non_navigable_error[E]):
        "destination"
    else if (navigation_path_invalid_instigator_error[E]):
        "instigator"
    else:
        "other"
```
