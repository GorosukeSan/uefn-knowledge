# post_process_device.Disable

> Summary: Disables this device only for the instigating `Agent`.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Disables this device only for the instigating `Agent`.
Disable<public>(Agent:agent):void = external {}

# Disables this device for all players.
Disable<public>():void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
