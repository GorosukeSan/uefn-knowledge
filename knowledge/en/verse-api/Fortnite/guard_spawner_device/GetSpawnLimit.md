# guard_spawner_device.GetSpawnLimit

> Summary: Returns the spawn limit of the device.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the spawn limit of the device.
GetSpawnLimit<public>()<transacts>:int = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- v44.00: `GetSpawnLimit as placed` → `1`
<!-- CHK:BEGIN -->

## Notes
- Calling Spawn() with no arguments three times in a row grew GetAgents to 1, 2, 3, and SpawnedEvent fired three times.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# Returns the spawn limit from the device settings. Repeated Spawn calls do not stop at this value.
getspawnlimit_example := class(creative_device):
    @editable
    Target:guard_spawner_device = guard_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Value := Target.GetSpawnLimit()
        Print("GetSpawnLimit value: {Value}")
```
