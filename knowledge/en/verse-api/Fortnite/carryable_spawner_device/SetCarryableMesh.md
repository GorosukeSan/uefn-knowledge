# carryable_spawner_device.SetCarryableMesh

> Summary: Set the mesh of the carryable. This will update immediately if already spawned, and also apply to any carryable spawned from this device in the future.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Set the mesh of the carryable.
# This will update immediately if already spawned, and also apply to any carryable spawned from this device in the future.
SetCarryableMesh<public>(Mesh:mesh):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
