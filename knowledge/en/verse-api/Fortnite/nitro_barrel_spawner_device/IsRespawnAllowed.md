# nitro_barrel_spawner_device.IsRespawnAllowed

> Summary: Succeeds if the barrel has respawn allowed.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Succeeds if the barrel has respawn allowed.
IsRespawnAllowed<public>()<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

isrespawnallowed_example := class(creative_device):
    @editable
    Device:nitro_barrel_spawner_device = nitro_barrel_spawner_device{}

    OnBegin<override>()<suspends>:void =
        if (Device.IsRespawnAllowed[]):
            Print("リスポーンする")
        else:
            Print("リスポーンしない")
```
