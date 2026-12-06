# input_trigger_device.UnregisterAll

> Summary: Clears the list of registered players. *Registered Player Behavior* determines whether registered players meet the device requirements.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Clears the list of registered players.
# *Registered Player Behavior* determines whether registered players meet the device requirements.
UnregisterAll<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
