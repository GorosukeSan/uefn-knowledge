# keyframed_movement_component.Stop

> Summary: Stop and reset transform to the initial state. Subsequently calling Play() will begin the animation anew.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph/KeyframedMovement`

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
