# radio_device.Unregister

> Summary: Removes the specified agent as a target for the Radio to play audio from if previously Registered
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Removes the specified agent as a target for the Radio to play audio from if previously Registered
Unregister<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
