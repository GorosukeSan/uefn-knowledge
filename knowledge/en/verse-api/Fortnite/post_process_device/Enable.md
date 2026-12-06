# post_process_device.Enable

> Summary: Enables this device only for the instigating `Agent`.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Enables this device only for the instigating `Agent`.
Enable<public>(Agent:agent):void = external {}

# Enables this device for all players.
Enable<public>():void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
