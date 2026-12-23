# switch_device.SetStateResetTime

> 要約: 状態が自動で戻るまでの秒数を設定する（agent を渡すとその agent 分）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Updates the *State Reset Time* for the device, in seconds, clamped to the Min and Max defined in the device.
# This will not apply to any state reset timers currently in effect.
# Set to 0.0 to disable the State Reset Time. Set to less than 0.0 to reset to default.
SetStateResetTime<public>(Time:float):void = external {}

# Updates the *State Reset Time* for the device, in seconds,for a specific player (if *Store State Per Player* is *Yes*), clamped to the Min and Max defined in the device.
# This will not apply to any state reset timers currently in effect.
# Set to 0.0 to disable the State Reset Time. Set to less than 0.0 to reset to default.
SetStateResetTime<public>(Agent:agent, Time:float):void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetStateResetTime(3.0) / SetStateResetTime(P, 4.0) → GetStateResetTime` → `before=-1.000000 after=3.000000 agent=4.000000 global=4.000000`
<!-- CHK:BEGIN -->

## 注意点
- agent を渡して設定しても、agent なしの GetStateResetTime も同じ値になった。IsStatePerAgent が false のデバイスで、P・Q・全体のどれに設定しても 3 つとも同じ値になった。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

setstateresettime_example := class(creative_device):
    @editable
    Device:switch_device = switch_device{}

    OnBegin<override>()<suspends>:void =
        Device.SetStateResetTime(5.0)
        Device.SetState(true)
```
