# carryable_spawner_device.ForcePlayerToCarry

> Summary: Forces the carryable to be carried by the provided `player`, teleporting it into their hands. If not in a viable state to carry the item (such as in a vehicle), or if the `player` fails the device's filters, it is ignored.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Forces the carryable to be carried by the provided `player`, teleporting it into their hands.
# If not in a viable state to carry the item (such as in a vehicle), or if the `player` fails the device's filters, it is ignored.
ForcePlayerToCarry<public>(Player:player):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Verified (v44.00, in the editor; PickUpEvent arrives): `IsSpawned → Despawn → IsSpawned → Spawn → IsSpawned and SpawnEvent → ForcePlayerToCarry(P) → PickUpEvent → IsEnabled, Disable, Enable` → `spawned0=1 despawn=0 spawn=1 ev=spawn | forceCarry ev=pickUp spawned=1 | enabled=1 disable=0 | despawnWhileCarried=0`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 指定した `player` にキャリアブルを持たせ、手元へテレポートする。
forceplayertocarry_example := class(creative_device):
    @editable
    Target:carryable_spawner_device = carryable_spawner_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Player := player[Agent]):
            Target.ForcePlayerToCarry(Player)
```
