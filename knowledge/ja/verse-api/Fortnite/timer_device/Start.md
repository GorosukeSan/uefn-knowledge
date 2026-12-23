# timer_device.Start

> 要約: タイマーを始める（残り時間が減る）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Starts the timer for `Agent`.
Start<public>(Agent:agent):void = external {}

# Starts the timer.
Start<public>():void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v43.12 実機）: `10 秒で Start → 1 秒後 → Pause して 0.5 秒後 → Reset` → `after1s=8.998239 pausedAfter0.5s=8.998239 afterReset=30.000000`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

start_example := class(creative_device):
    @editable
    Device:timer_device = timer_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Device.Start(Agent)
```
