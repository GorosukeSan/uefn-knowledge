# execution_listenable.Subscribe

> Summary: Subscribe a callback function to this TickEvent phase. The input parameter to your function (DeltaTime) is the time that has passed between the last update and the current update.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Subscribe a callback function to this TickEvent phase. The input parameter to your function (DeltaTime) is the time that has passed between the last update and the current update.
Subscribe<native><override>(Callback:type {_(:float):void})<transacts>:cancelable
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Subscribe to PrePhysics / PostPhysics for 1 second → count, last DeltaTime, and whether it stops increasing after Cancel` → `pre=30 post=30 lastDelta=0.033394 afterCancelPre=30`
