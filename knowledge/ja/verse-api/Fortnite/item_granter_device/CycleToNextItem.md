# item_granter_device.CycleToNextItem

> 要約: 次のアイテムに切り替える。*Grant on Cycle*が設定されていれば`Agent`にそのアイテムを付与する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Cycles to the next item. If *Grant on Cycle* is set `Agent` will be granted the item.
CycleToNextItem<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 挙動のまとめ
- 以下の実機の値は、アイテムを 1 つも登録していない granter（置いたまま）での結果。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `CycleToNextItem(P) ×3 で GetItemIndex の移り変わり` → `0->-1->-1->-1`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 次のアイテムに切り替える。*Grant on Cycle*が設定されていれば`Agent`にそのアイテムを付与する。
cycletonextitem_example := class(creative_device):
    @editable
    Target:item_granter_device = item_granter_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.CycleToNextItem(Agent)
```
