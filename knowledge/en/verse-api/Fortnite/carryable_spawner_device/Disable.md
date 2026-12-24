# carryable_spawner_device.Disable

> Summary: Disables this device, preventing it from listening for inputs and sending events. When disabled, the carryable is unspawned, if it exists.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Disables this device, preventing it from listening for inputs and sending events.
# When disabled, the carryable is unspawned, if it exists.
Disable<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `IsSpawned → Despawn → IsSpawned → Spawn → IsSpawned and SpawnEvent → ForcePlayerToCarry(P) → PickUpEvent → IsEnabled, Disable, Enable` → `spawned0=1 despawn=0 spawn=1 ev=spawn | forceCarry ev=pickUp spawned=1 | enabled=1 disable=0 | despawnWhileCarried=0`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# Disables this device and stops listening for inputs and sending events. While disabled, any existing carryable is despawned.
disable_example := class(creative_device):
    @editable
    Target:carryable_spawner_device = carryable_spawner_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Disable()
```
