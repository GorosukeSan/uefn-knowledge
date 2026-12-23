# player.ProjectWorldToViewport

> Summary: Transforms a 3D world position to viewport space coordinates in centimeters. Returns a vector3 where `Left` is the horizontal viewport coordinate (positive is rightward from the screen's top-left corner) and `Up` is the vertical viewport coordinate (positive is upward, so a point below the top of the screen has a negative `Up`). `Forward` is always 0 because viewport coordinates are 2D. Fails if the world position is behind the camera.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/Simulation`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4100}
# Transforms a 3D world position to viewport space coordinates in centimeters. Returns a vector3 where `Left` is the horizontal viewport coordinate (positive is rightward from the screen's top-left corner) and `Up` is the vertical viewport coordinate (positive is upward, so a point below the top of the screen has a negative `Up`). `Forward` is always 0 because viewport coordinates are 2D. Fails if the world position is behind the camera.
(Player:player).ProjectWorldToViewport<native><public>(WorldPosition:(/Verse.org/SpatialMath:)vector3)<decides><reads>:(/Verse.org/SpatialMath:)vector3
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `@available {MinUploadedAtFNVersion := 4100}` (usable in projects uploaded with v41.00 or later)
- Extension function: call `X.ProjectWorldToViewport(...)` on a value of `player`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Transform own character position and a far point directly below` → `self={Forward = 0.000000, Left = 20.146435, Up = -22.774498} far={Forward = 0.000000, Left = 27.889118, Up = -6410.112507}`
- Verified (v44.00, in the editor; 0 round-trip difference with DeprojectViewportToWorld, and failing on a point behind): `Compare the view transform, the UE version of the view, and screen conversion` → a point straight ahead of the view is (Left 25.4, Up -14.2875)

## Specification
- In the editor: converting your character position and a far point straight below gave `Forward = 0`; `Left` were about the same at 20.1 and 27.9, while `Up` were far apart at -22.8 and -6410.1 (partially verified).

## Example
```verse
using { /Verse.org/Simulation }
using { /Verse.org/Input }
using { /Verse.org/SpatialMath }
using { /Verse.org/SceneGraph }

# ワールドの点が画面のどこにあるか（カメラの後ろなら false）
OnScreenPosition(P:player, World:vector3):?vector3 =
    option{P.ProjectWorldToViewport[World]}
```
