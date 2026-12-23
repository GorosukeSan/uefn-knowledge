# carryable_spawner_device.SetCarryableMaterial

> Summary: Set the material of the carryable. Index describes which material index on the mesh the material will apply to. This will update immediately if already spawned, and also apply to any carryable spawned from this device in the future.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Set the material of the carryable.
# Index describes which material index on the mesh the material will apply to.
# This will update immediately if already spawned, and also apply to any carryable spawned from this device in the future.
SetCarryableMaterial<public>(Material:material, ?Index:int = external {}):void = external {}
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

# 運べるオブジェクトのマテリアルを差し替える。
setcarryablematerial_example := class(creative_device):
    @editable
    Spawner:carryable_spawner_device = carryable_spawner_device{}
    @editable
    NewMaterial:?material = false

    OnBegin<override>()<suspends>:void =
        if (Material := NewMaterial?):
            Spawner.SetCarryableMaterial(Material)
```
