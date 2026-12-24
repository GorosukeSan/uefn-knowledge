# player.ProjectWorldToViewport

> Summary: Returns where a world position appears on the player's screen. Use it to pick the target closest to where someone is aiming, or to lay a UI marker over a distant goal.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Simulation`

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Input }
using { /Verse.org/SpatialMath }

# Returns the target closest on screen to the point being aimed at
FindTargetNearAim<public>(Player:player, AimPosition:vector3, Targets:[]entity):?entity =
    var Nearest:?entity = false
    var NearestDistance:float = Inf
    if (Aim := Player.ProjectWorldToViewport[AimPosition]):
        for:
            Target : Targets
            Position := Target.GetGlobalTransform().Translation
            # Targets behind the camera drop out here
            OnScreen := Player.ProjectWorldToViewport[Position]
            ScreenDistance := Distance(Aim, OnScreen)
            ScreenDistance < NearestDistance
        do:
            set Nearest = option{Target}
            set NearestDistance = ScreenDistance
    Nearest
```

It requires `using { /Verse.org/Input }`. It fails for points behind the camera. Used as a `for` condition, as in the sample, it drops the targets behind the player.

## Behavior and notes
The result is a `vector3` in centimeters, not pixels. The origin is the top-left corner, `Left` grows toward the right, and `Up` becomes more negative further down. `Forward` is always 0. The names look reversed, so it helps to `Print` a value once before you build on it.

It also succeeds for points outside the screen as long as they are in front of the camera. For a point far below, `Up` was -6410 (v44.00). Use the returned value to decide whether it is on the screen. In the measured setup, the center of the screen was `Left` 25.4 and `Up` -14.29 (v44.00); the bottom-right corner is twice that.

The opposite conversion is `DeprojectViewportToWorld`. Pass a screen point in the same units and you get an `Origin` near the camera and a `Direction` pointing into the world. The depth is unknown, so use something like [FindSweepHits](../entity/FindSweepHits.md) to find what the ray hits.

Both are available for islands uploaded with v41.00 or later.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4100}
# Transforms a 3D world position to viewport space coordinates in centimeters. Returns a vector3 where `Left` is the horizontal viewport coordinate (positive is rightward from the screen's top-left corner) and `Up` is the vertical viewport coordinate (positive is upward, so a point below the top of the screen has a negative `Up`). `Forward` is always 0 because viewport coordinates are 2D. Fails if the world position is behind the camera.
(Player:player).ProjectWorldToViewport<native><public>(WorldPosition:(/Verse.org/SpatialMath:)vector3)<decides><reads>:(/Verse.org/SpatialMath:)vector3
```
