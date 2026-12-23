# item_spawner_device.GetEnableRespawnTimer

> Summary: Returns device *Respawn Item on Timer* option (see `SetTimeBetweenSpawns`)
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns device *Respawn Item on Timer* option (see `SetTimeBetweenSpawns`)
GetEnableRespawnTimer<public>()<transacts>:logic = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Defaults of GetTimeBetweenSpawns and GetEnableRespawnTimer → SetTimeBetweenSpawns(4), (-1) → SetEnableRespawnTimer(inverted) → read back → restore` → `time0=10.000000 set4=4.000000 setNeg=0.000000 respawn0=1 toggled=0`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# デバイスの*Respawn Item on Timer*オプションの値を返す。
getenablerespawntimer_example := class(creative_device):
    @editable
    Target:item_spawner_device = item_spawner_device{}

    OnBegin<override>()<suspends>:void =
        if (Target.GetEnableRespawnTimer() = true):
            Print("GetEnableRespawnTimer は true")
        else:
            Print("GetEnableRespawnTimer は false")
```
