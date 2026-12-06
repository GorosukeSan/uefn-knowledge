# hive_stash_device.Disable

> Summary: Disable the device, preventing players from interacting with it. Changes to health and state, such as those caused by damage, can still be applied.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Disable the device, preventing players from interacting with it. Changes to health and state, such as those caused by damage, can still be applied.
Disable<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
