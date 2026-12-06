# timer_device.Start

> Summary: Starts the timer for `Agent`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Starts the timer for `Agent`.
Start<public>(Agent:agent):void = external {}

# Starts the timer.
Start<public>():void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v43.12, in the editor): `Start with 10 seconds → after 1 second → Pause and after 0.5 seconds → Reset` → `after1s=8.998239 pausedAfter0.5s=8.998239 afterReset=30.000000`
