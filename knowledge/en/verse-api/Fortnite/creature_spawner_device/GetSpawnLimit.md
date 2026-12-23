# creature_spawner_device.GetSpawnLimit

> Summary: Returns the spawn limit of the device.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the spawn limit of the device.
GetSpawnLimit<public>()<transacts>:int = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# デバイスのスポーン上限数を返す。
getspawnlimit_example := class(creative_device):
    @editable
    Target:creature_spawner_device = creature_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Value := Target.GetSpawnLimit()
        Print("GetSpawnLimit の値: {Value}")
```
