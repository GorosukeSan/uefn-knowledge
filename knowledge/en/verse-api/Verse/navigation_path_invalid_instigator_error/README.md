# navigation_path_invalid_instigator_error

> Summary: The `entity` looking for a path is gone or not in the scene.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Navigation`

## Behavior and notes
This is the reason when you keep searching for an enemy that was removed or an entity you detached with `RemoveFromParent`. Searching again does not help, so end the movement loop.

Mind the order of the checks. In a level without a navmesh, calling it on an `entity` that was never in the scene returned the [start error](../navigation_path_start_non_navigable_error/README.md) in v44.00. Testing `Entity.IsInScene[]` before `FindPath` is more reliable.

It is `@experimental`, so you cannot use it in a published island.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
@experimental
# `Instigator` is gone or not in the scene.
navigation_path_invalid_instigator_error<public> := class<computes><epic_internal>(navigation_path_error):
```

## Related
- [navigation_path_error](../navigation_path_error/README.md)
