# creature_spawner_device.EliminateCreatures

> Summary: Eliminates all creatures spawned by this device.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Eliminates all creatures spawned by this device.
EliminateCreatures<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# このデバイスがスポーンしたクリーチャーをすべて倒す。
eliminatecreatures_example := class(creative_device):
    @editable
    Target:creature_spawner_device = creature_spawner_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.EliminateCreatures()
```
