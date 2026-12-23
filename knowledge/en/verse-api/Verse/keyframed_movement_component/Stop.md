# keyframed_movement_component.Stop

> Summary: Stop and reset transform to the initial state. Subsequently calling Play() will begin the animation anew.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph/KeyframedMovement`

## Declaration
```verse
# Stop and reset transform to the initial state. Subsequently calling Play() will begin the animation anew.
Stop<public>():void = external {}

# Stop and reset transform to the initial state. Subsequently calling Play() will begin the animation anew.
Stop<native><public>(BlendOutTime:float):void
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Stop() a 1-second movement at 0.3 seconds → position (does it go back or stay in place?)` → `afterStop=30.056195 after0.3s=30.056195 playing=false paused=false`

## Specification
- `StopInternal` pushes the current local transform onto the `HaltAt` command, and if playing or paused does `SetContextualTransform(HaltTransform)` (that is, stays at the current pose), `SetPlaying(false)`, `CurrentAnimationTimestamp = 0`. Unlike the digest description "reset transform to the initial state", the pose does not return to the start (matches the UEFN editor record).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SceneGraph/KeyframedMovement }
using { /Verse.org/SpatialMath }

# 0.5 秒かけてゆっくり止める
SlowStop(Mover:keyframed_movement_component):void =
    Mover.Stop(0.5)
```
