# switch_device.GetStateResetTime

> 要約: 状態が自動で戻るまでの秒数を返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns the value of *State Reset Time*, in seconds, for the device. Returns -1.0 if *State Reset Time* is not used.
GetStateResetTime<public>()<transacts>:float = external {}

# Returns the value of *State Reset Time*, in seconds, for the device, for a specific player. Returns -1.0 if *State Reset Time* is not used.
GetStateResetTime<public>(Agent:agent)<transacts>:float = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `置いたままの GetStateResetTime() / (P)` → `global=-1.000000 agent=-1.000000`
<!-- CHK:BEGIN -->

## 注意点
- 置いたままの値は -1.0 だった。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

getstateresettime_example := class(creative_device):
    @editable
    Device:switch_device = switch_device{}

    OnBegin<override>()<suspends>:void =
        Print("自動で戻るまで {Device.GetStateResetTime()} 秒")
```
