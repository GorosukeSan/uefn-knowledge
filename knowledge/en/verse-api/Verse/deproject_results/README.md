# deproject_results

> Summary: A point on the screen turned into a line going into the world. It holds the start `Origin` and the direction `Direction`.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Input`

## When to use it
Use it to place something where the player taps or clicks, or to pick the object behind a mark on the screen. It is the return value of `Player.DeprojectViewportToWorld(ScreenPosition)`.

A screen point has no depth, so you get a line and not a position. Where the line stops is for you to work out. For the opposite direction, where a world position appears on screen, use [ProjectWorldToViewport](../player/ProjectWorldToViewport.md).

## How to use it
For a top-down game, this finds the ground position under a press.

(type-checked, v44.10)
```verse
using { /Verse.org/Input }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# The spot on flat ground at GroundHeight (cm) that a screen point is pointing at
FindGroundPoint<public>(Player:player, ViewportPosition:vector3, GroundHeight:float)<transacts><decides>:vector3 =
    Ray := Player.DeprojectViewportToWorld(ViewportPosition)
    # A ray toward the sky or level with the ground never reaches it
    Ray.Direction.Up < 0.0
    DistanceToGround := (GroundHeight - Ray.Origin.Up) / Ray.Direction.Up
    # Fails when the camera is below the ground
    DistanceToGround > 0.0
    Ray.Origin + Ray.Direction * DistanceToGround
```

You can pass the value received from `PointerSelect` with `TouchMapping` enabled as `ViewportPosition` ([UI module](../UI/README.md)). The unit is cm, not pixels.

For flat ground this calculation is enough. For uneven terrain or objects, cast a [ray](../../../uefn/02_SceneGraphDesign/Raycast.md) from `Origin` along `Direction`.

## Behavior and notes
`Origin` is the position of the camera. A ray from there also hits the player's own character in front of the camera, and things too close to be drawn. Exclude the character from the results and skip hits that are too near.

`Direction` has length 1. Multiply it by a distance in cm: a point 10 m away is `Ray.Origin + Ray.Direction * 1000.0`.

A press near the horizon reaches the ground very far away. Decide on a range and refuse positions beyond it.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4100}
# Holds the world-space ray produced by deprojecting a viewport coordinate.
deproject_results<native><public> := struct:
    # World space position of the camera (the ray's origin). This is the camera eye point, not the near plane — a trace starting here may intersect geometry between the camera and the near plane that is not visible on screen. Use collision filtering to ignore the player pawn, or advance the start point along Direction past the near clip distance.
    Origin<native>:(/Verse.org/SpatialMath:)vector3

    # Normalized world space direction vector of the ray, pointing from the camera through the given viewport coordinate into the scene.
    Direction<native>:(/Verse.org/SpatialMath:)vector3
```

- `@available {MinUploadedAtFNVersion := 4100}` (usable in projects uploaded with v41.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Origin` | `vector3` | Start of the line: the position of the camera. |
| `Direction` | `vector3` | Direction into the scene, with length 1. |

## Related
- [player](../player/README.md)
