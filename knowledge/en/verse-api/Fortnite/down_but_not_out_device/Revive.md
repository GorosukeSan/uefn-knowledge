# down_but_not_out_device.Revive

> Summary: Sets the `Agent` to the `healthy` player state if they are in the `down but not out` player state.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Sets the `Agent` to the `healthy` player state if they are in the `down but not out` player state.
Revive<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
