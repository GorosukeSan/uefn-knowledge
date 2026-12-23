# nitro_barrel_spawner_device.GetRespawnDelay

> Summary: Returns the delay between exploding and respawning (if allowed), in seconds.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the delay between exploding and respawning (if allowed), in seconds.
GetRespawnDelay<public>():float = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

getrespawndelay_example := class(creative_device):
    @editable
    Device:nitro_barrel_spawner_device = nitro_barrel_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Print("リスポーン遅延 {Device.GetRespawnDelay()} 秒")
```
