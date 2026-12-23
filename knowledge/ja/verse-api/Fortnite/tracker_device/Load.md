# tracker_device.Load

> 要約: `Agent` の追跡中の進捗を読み込む。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Loads tracked progress for `Agent`. Only valid if *Use Persistence* is set to *Use*.
Load<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 注意点
- *Use Persistence* が *Use* のときのみ有効。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

load_example := class(creative_device):
    @editable
    Device:tracker_device = tracker_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Device.Load(Agent)
```
