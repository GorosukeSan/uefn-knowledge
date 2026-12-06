# scout_spire_device.Enable

> Summary: Enable the device, causing the Spire to become activated when players are within the `Activation Distance`. * Does nothing if the Spire is destroyed or already enabled.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Enable the device, causing the Spire to become activated when players are within the `Activation Distance`.
# * Does nothing if the Spire is destroyed or already enabled.
Enable<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
