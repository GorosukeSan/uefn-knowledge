# timer.Pause

> Summary: timer.Pause
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
Pause<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Play → 0.2 seconds → Pause → another 0.3 seconds` → `paused seconds=0.201000 playing=true paused=true | 0.3s later seconds=0.201000`
