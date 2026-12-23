# item_spawner_device.SetEnableRespawnTimer

> Summary: Sets device *Respawn Item on Timer* option (see `SetTimeBetweenSpawns`)
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets device *Respawn Item on Timer* option (see `SetTimeBetweenSpawns`)
SetEnableRespawnTimer<public>((local:)Respawn:logic):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Defaults of GetTimeBetweenSpawns and GetEnableRespawnTimer → SetTimeBetweenSpawns(4), (-1) → SetEnableRespawnTimer(inverted) → read back → restore` → `time0=10.000000 set4=4.000000 setNeg=0.000000 respawn0=1 toggled=0`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 再スポーンのタイマーを使うかどうかを切り替える。
setenablerespawntimer_example := class(creative_device):
    @editable
    Spawner:item_spawner_device = item_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Spawner.SetEnableRespawnTimer(true)
        if (Spawner.GetEnableRespawnTimer() = true):
            Print("再スポーンのタイマーが有効")
```
