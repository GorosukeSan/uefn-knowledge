# carryable_spawner_device.Despawn

> Summary: Despawn the carryable, if it exists.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Despawn the carryable, if it exists.
Despawn<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Verified (v44.00, in the editor; IsSpawned and SpawnEvent agree): `IsSpawned → Despawn → IsSpawned → Spawn → IsSpawned and SpawnEvent → ForcePlayerToCarry(P) → PickUpEvent → IsEnabled, Disable, Enable` → `spawned0=1 despawn=0 spawn=1 ev=spawn | forceCarry ev=pickUp spawned=1 | enabled=1 disable=0 | despawnWhileCarried=0`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# キャリアブルが存在すれば消す（デスポーン）。
despawn_example := class(creative_device):
    @editable
    Target:carryable_spawner_device = carryable_spawner_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Despawn()
```
