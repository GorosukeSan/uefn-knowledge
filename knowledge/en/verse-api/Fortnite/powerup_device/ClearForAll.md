# powerup_device.ClearForAll

> Summary: Removes the powerup effect without an agent reference. Requires *Apply To* set to *All Players*.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Removes the powerup effect without an agent reference.
# Requires *Apply To* set to *All Players*.
ClearForAll<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Notes
- Available only when *Apply To* is *All Players*.
