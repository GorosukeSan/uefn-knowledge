# collectible_object_device.Respawn

> Summary: Immediately respawns the object for the instigating agent. This will be affected by the option *Consume If Collected By*.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Immediately respawns the object for the instigating agent.
# This will be affected by the option *Consume If Collected By*.
(/Fortnite.com/Devices/collectible_object_device:)Respawn<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
