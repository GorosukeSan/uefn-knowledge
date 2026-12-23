# carryable_spawner_device.SetCarryableMesh

> Summary: Set the mesh of the carryable. This will update immediately if already spawned, and also apply to any carryable spawned from this device in the future.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Set the mesh of the carryable.
# This will update immediately if already spawned, and also apply to any carryable spawned from this device in the future.
SetCarryableMesh<public>(Mesh:mesh):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }
using { /Verse.org/Assets }

# 運べるオブジェクトのメッシュを差し替える。
setcarryablemesh_example := class(creative_device):
    @editable
    Spawner:carryable_spawner_device = carryable_spawner_device{}
    @editable
    NewMesh:?mesh = false

    OnBegin<override>()<suspends>:void =
        if (Mesh := NewMesh?):
            Spawner.SetCarryableMesh(Mesh)
```
