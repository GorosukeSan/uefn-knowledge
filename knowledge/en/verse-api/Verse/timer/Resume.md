# timer.Resume

> Summary: timer.Resume
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
Resume<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Advance 0.2 seconds and Pause → hold 0.3 seconds → Resume → 0.2 seconds` → `seconds=0.400000 playing=true paused=false`
- Partially verified (v44.00, in the editor): `Resume on a timer that has not been Played` → `resumeWithoutPlay seconds=0.000000 playing=false paused=false`
