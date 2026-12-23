# collectible_object_device.Respawn

> Summary: Immediately respawns the object for the instigating agent. This will be affected by the option *Consume If Collected By*.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Immediately respawns the object for the instigating agent.
# This will be affected by the option *Consume If Collected By*.
(/Fortnite.com/Devices/collectible_object_device:)Respawn<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->
- Partially verified (v44.00, in the editor): `Hide → Show → Respawn(P) → RespawnForAll` → `no error`

## Example
```verse
using { /Fortnite.com/FortPlayerUtilities }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# きっかけとなった `agent` 向けにオブジェクトを即座にリスポーンする。
respawn_example := class(creative_device):
    @editable
    Target:collectible_object_device = collectible_object_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Respawn(Agent)
```
