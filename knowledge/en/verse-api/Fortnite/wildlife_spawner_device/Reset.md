# wildlife_spawner_device.Reset

> Summary: Resets the count on the *Total Spawn Count* option.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Resets the count on the *Total Spawn Count* option.
(/Fortnite.com/Devices/wildlife_spawner_device:)Reset<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Reset → number of GetAgents` → `agents=0 (no error)`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

reset_example := class(creative_device):
    @editable
    Device:wildlife_spawner_device = wildlife_spawner_device{}

    OnBegin<override>()<suspends>:void =
        # 総出現数の数えを戻す。
        Device.Reset()
```
