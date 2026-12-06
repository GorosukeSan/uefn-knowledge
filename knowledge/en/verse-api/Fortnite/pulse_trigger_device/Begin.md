# pulse_trigger_device.Begin

> Summary: Starts the damage pulse.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Starts the damage pulse.
Begin<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Begin → 0.5 seconds → End` → `no error damage=0.000000 loops=1 speed=9.386667`
