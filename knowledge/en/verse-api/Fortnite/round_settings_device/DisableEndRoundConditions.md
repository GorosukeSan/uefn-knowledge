# round_settings_device.DisableEndRoundConditions

> Summary: Disables all end-round conditions. The round must be ended through calling `EndRound` or a creative event after this is called.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Disables all end-round conditions. The round must be ended through calling `EndRound` or a creative event after this is called.
DisableEndRoundConditions<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
