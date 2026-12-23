# tracker_device.Decrement

> 要約: agent の値を 1 減らす。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Decrease the tracked value by *Amount to Change on Received Signal* for `Agent`.
Decrement<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetValue(P, 2) → Decrement、SetValue(P, 0) → Decrement（0 より下がるか）` → `2-1=1 0-1=0`
<!-- CHK:BEGIN -->

## 注意点
- 値が 0 のときに減らしても 0 のままだった。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

decrement_example := class(creative_device):
    @editable
    Device:tracker_device = tracker_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Device.Decrement(Agent)
```
