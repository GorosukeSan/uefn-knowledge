# carryable_spawner_device.IsSpawned

> Summary: Fails if the carryable does not exist in-world.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Fails if the carryable does not exist in-world.
IsSpawned<public>()<decides><reads>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- Verified (v44.00, in the editor; IsSpawned and SpawnEvent agree): `IsSpawned → Despawn → IsSpawned → Spawn → IsSpawned and SpawnEvent → ForcePlayerToCarry(P) → PickUpEvent → IsEnabled, Disable, Enable` → `spawned0=1 despawn=0 spawn=1 ev=spawn | forceCarry ev=pickUp spawned=1 | enabled=1 disable=0 | despawnWhileCarried=0`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# キャリアブルがワールドに存在しなければ失敗する（`<decides>`）。
isspawned_example := class(creative_device):
    @editable
    Target:carryable_spawner_device = carryable_spawner_device{}

    OnBegin<override>()<suspends>:void =
        if (Target.IsSpawned[]):
            Print("IsSpawned が成功した")
        else:
            Print("IsSpawned が失敗した")
```
