# carryable_spawner_device.IsEnabled

> Summary: Succeeds if the object is enabled, fails if it is disabled.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Succeeds if the object is enabled, fails if it is disabled.
IsEnabled<override>()<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Behavior in the editor
- v44.00: `IsSpawned → Despawn → IsSpawned → Spawn → IsSpawned and SpawnEvent → ForcePlayerToCarry(P) → PickUpEvent → IsEnabled, Disable, Enable` → `spawned0=1 despawn=0 spawn=1 ev=spawn | forceCarry ev=pickUp spawned=1 | enabled=1 disable=0 | despawnWhileCarried=0`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# Succeeds if enabled and fails if disabled (`<decides>`).
isenabled_example := class(creative_device):
    @editable
    Target:carryable_spawner_device = carryable_spawner_device{}

    OnBegin<override>()<suspends>:void =
        if (Target.IsEnabled[]):
            Print("IsEnabled succeeded")
        else:
            Print("IsEnabled failed")
```
