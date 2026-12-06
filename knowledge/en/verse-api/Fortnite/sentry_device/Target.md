# sentry_device.Target

> Summary: Sets the sentry to target `Agent`. The sentry will not target agents on the same team as the sentry.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Sets the sentry to target `Agent`. The sentry will not target agents on the same team as the sentry.
Target<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
