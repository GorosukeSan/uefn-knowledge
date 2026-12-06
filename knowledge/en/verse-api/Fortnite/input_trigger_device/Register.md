# input_trigger_device.Register

> Summary: Adds `Agent` to the registered player list. *Registered Player Behavior* determines whether registered players meet the device requirements.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Adds `Agent` to the registered player list.
# *Registered Player Behavior* determines whether registered players meet the device requirements.
Register<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
