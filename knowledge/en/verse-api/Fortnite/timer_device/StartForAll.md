# timer_device.StartForAll

> Summary: Starts the timer for all `agent`s.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Starts the timer for all `agent`s.
StartForAll<public>(Agent:agent):void = external {}

# Starts the timer for all `agent`s.
StartForAll<public>():void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `StartForAll → GetActiveDuration after 0.5 seconds` → `after0.5s=9.499083`
