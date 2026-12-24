# navigation_path_destination_non_navigable_error

> Summary: There is no walkable place at the destination of the path.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Navigation`

## Behavior and notes
This is the reason for a destination nobody can stand on, such as a point in the air or inside a wall. If you send movers to a clicked or random position, pick a new destination when you see this one.

You do not get it when the check on the start fails first. Aiming 50 m up in the air in a level without a navmesh returned the [start error](../navigation_path_start_non_navigable_error/README.md) in v44.00.

It is `@experimental`, so you cannot use it in a published island.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
@experimental
# There is currently no navigable point at the destination.
navigation_path_destination_non_navigable_error<public> := class<computes><epic_internal>(navigation_path_error):
```

## Related
- [navigation_path_error](../navigation_path_error/README.md)
