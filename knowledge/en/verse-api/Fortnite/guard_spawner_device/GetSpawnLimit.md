# guard_spawner_device.GetSpawnLimit

> Summary: Returns the spawn limit of the device.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the spawn limit of the device.
GetSpawnLimit<public>()<transacts>:int = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetSpawnLimit as placed` → `1`
<!-- CHK:BEGIN -->

## Notes
- Calling Spawn() with no arguments three times in a row grew GetAgents to 1, 2, 3, and SpawnedEvent fired three times.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# デバイスの設定にある出現数の上限値を返す。Spawn を重ねてもこの値で止まらない。
getspawnlimit_example := class(creative_device):
    @editable
    Target:guard_spawner_device = guard_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Value := Target.GetSpawnLimit()
        Print("GetSpawnLimit の値: {Value}")
```
