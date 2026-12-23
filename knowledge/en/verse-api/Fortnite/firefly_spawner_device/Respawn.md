# firefly_spawner_device.Respawn

> Summary: Spawns new fireflies. The previous fireflies will be destroyed before a new fireflies spawn.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Spawns new fireflies. The previous fireflies will be destroyed before a new fireflies spawn.
(/Fortnite.com/Devices/firefly_spawner_device:)Respawn<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/FortPlayerUtilities }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 新しいホタルをスポーンする。以前のホタルは新規スポーンの前に破棄される。
respawn_example := class(creative_device):
    @editable
    Target:firefly_spawner_device = firefly_spawner_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Respawn()
```
