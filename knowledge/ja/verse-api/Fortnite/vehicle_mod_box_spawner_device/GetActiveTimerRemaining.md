# vehicle_mod_box_spawner_device.GetActiveTimerRemaining

> 要約: 動いているタイマーの残り秒数を返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns the remaining time (in seconds) of the device's active spawn timer.
# * If there is no active timer, return `0.0`.
GetActiveTimerRemaining<public>()<transacts>:float = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `箱が出ているときの GetActiveTimerRemaining` → `spawned=true remaining=0.000000`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

getactivetimerremaining_example := class(creative_device):
    @editable
    Device:vehicle_mod_box_spawner_device = vehicle_mod_box_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Print("タイマー残り {Device.GetActiveTimerRemaining()} 秒")
```
