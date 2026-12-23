# timer_device.SetActiveDuration

> 要約: タイマーの残り時間（秒）を設定する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets the remaining time (in seconds) on the timer, if active, on `Agent`.
SetActiveDuration<public>(Time:float, Agent:agent):void = external {}

# Sets the remaining time (in seconds) on the timer, if active. Use this function if the timer is set to use the same time for all `agent`'s.
SetActiveDuration<public>(Time:float):void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v43.12 実機）: `SetMaxDuration(30) / SetActiveDuration(10) → Get` → `max=30.000000 active=10.000000 perAgent=false`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

setactiveduration_example := class(creative_device):
    @editable
    Device:timer_device = timer_device{}

    OnBegin<override>()<suspends>:void =
        Device.Start()
        Device.SetActiveDuration(30.0)
```
