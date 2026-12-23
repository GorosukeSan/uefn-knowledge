# conditional_button_device.SetItemScore

> 要約: キーアイテムで入る点を設定する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets the score to be awarded for a key item. `KeyItemIndex` ranges from `0` to number of key item types - 1.
SetItemScore<public>(KeyItemIndex:int, Score:int):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetItemScore(0, 7) → GetItemScore(0)、元に戻す` → `before=0 after=7`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# キーアイテムで入る点を設定する。
setitemscore_example := class(creative_device):
    @editable
    Target:conditional_button_device = conditional_button_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.SetItemScore(0, 10)
```
