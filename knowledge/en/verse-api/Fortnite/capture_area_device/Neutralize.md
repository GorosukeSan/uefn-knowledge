# capture_area_device.Neutralize

> Summary: Clears control of this device for all teams.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Clears control of this device for all teams.
Neutralize<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GiveControl(P) → subscribe to NeutralizeEvent and Neutralize → GiveControl(P) again` → `neutralizeEvents=1 giveControlAgainEvents=1`
