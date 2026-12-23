# race_checkpoint_device.SetAsCurrentCheckpoint

> 要約: このチェックポイントを `Agent` の現在のチェックポイントに設定する。`Agent` がまだこのチェックポイントを通過していない場合にのみ機能する。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets this checkpoint as the current checkpoint for `Agent`. This only functions if `Agent` has not already passed this checkpoint.
SetAsCurrentCheckpoint<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

setascurrentcheckpoint_example := class(creative_device):
    @editable
    Device:race_checkpoint_device = race_checkpoint_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # 押した人の現在のチェックポイントにする。
        Device.SetAsCurrentCheckpoint(Agent)
```
