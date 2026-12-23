# player.DeprojectViewportToWorld

> Summary: Transforms the given viewport space coordinates into 3D world origin and direction vectors. ViewportPosition is in centimeters: `Left` is the horizontal coordinate (positive rightward from the top-left corner) and `Up` is the vertical coordinate (positive upward, negative for points below the top of the screen). Only the `Left` and `Up` components are used; `Forward` is intentionally ignored because depth is unknown at the point of screen interaction — trace the returned ray against scene geometry to determine the world-space hit point at the correct depth.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/Simulation`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4100}
# Transforms the given viewport space coordinates into 3D world origin and direction vectors. ViewportPosition is in centimeters: `Left` is the horizontal coordinate (positive rightward from the top-left corner) and `Up` is the vertical coordinate (positive upward, negative for points below the top of the screen). Only the `Left` and `Up` components are used; `Forward` is intentionally ignored because depth is unknown at the point of screen interaction — trace the returned ray against scene geometry to determine the world-space hit point at the correct depth.
(Player:player).DeprojectViewportToWorld<native><public>(ViewportPosition:(/Verse.org/SpatialMath:)vector3)<reads>:deproject_results
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `@available {MinUploadedAtFNVersion := 4100}` (usable in projects uploaded with v41.00 or later)
- Extension function: call `X.DeprojectViewportToWorld(...)` on a value of `player`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Transform the screen center (0.5, 0.5)` → `origin={Forward = -452.252363, Left = -114.368019, Up = 175.581000} dir={Forward = 0.475587, Left = 0.805860, Up = 0.352714}`
- Verified (v44.00, in the editor; dot product with the view forward 1.0, and 0 round-trip difference with ProjectWorldToViewport): `Compare the view transform, the UE version of the view, and screen conversion` → the ray origin is 10cm from the view

## Specification
- In the editor: the result of passing the screen center (equivalent to 0.5, 0.5) is `Direction = {Forward = 0.4756, Left = 0.8059, Up = 0.3527}`, `Origin = {Forward = -452.3, Left = -114.4, Up = 175.6}` (partially verified).

## Example
```verse
using { /Verse.org/Simulation }
using { /Verse.org/Input }
using { /Verse.org/SpatialMath }
using { /Verse.org/SceneGraph }

# 画面上の点が指すレイの向き
RayDirection(P:player, Screen:vector3):vector3 =
    P.DeprojectViewportToWorld(Screen).Direction
```
