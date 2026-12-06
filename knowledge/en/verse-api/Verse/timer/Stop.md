# timer.Stop

> Summary: timer.Stop
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
Stop<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Stop before Play → Play 0.2 seconds → Stop (seconds, state, and the reason for StopEvent)` → `stopBeforePlay=[] afterStop seconds=0.000000 playing=false paused=false stops=[Explicit]`
