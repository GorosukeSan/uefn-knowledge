# navigation_path_start_non_navigable_error

> Summary: There is no walkable place at the start of the path. A level without a navmesh gives this error too.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Navigation`

## Behavior and notes
In v44.00, all of these returned this error when called in a level without a navmesh:

- from the player's feet to a point 400 cm away
- with the start or the destination 50 m up in the air
- with a destination 1 km away, off the floor
- called on an `entity` that is not a character

If you get it while standing on a floor, suspect the level's navmesh before the start coordinates. The code to tell the errors apart is in [navigation_path_error](../navigation_path_error/README.md).

It is `@experimental`, so you cannot use it in a published island.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
@experimental
# There is currently no navigable point at the start.
navigation_path_start_non_navigable_error<public> := class<computes><epic_internal>(navigation_path_error):
```
