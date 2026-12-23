# nitro_barrel_spawner_device.GetRespawnDelay

> 要約: 爆発してからリスポーンする（許可されている場合）までの遅延を秒で返す。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns the delay between exploding and respawning (if allowed), in seconds.
GetRespawnDelay<public>():float = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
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
