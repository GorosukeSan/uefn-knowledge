# item_granter_device.SetNextItem

> 要約: 次に付与するアイテムを`Index`で設定する。無効なインデックスを渡すと何もしない。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets the next item to be granted.
# * `Index` should be between `0` and the available item count - 1.
# * Calling `SetNextItem` with an invalid index will do nothing.
SetNextItem<public>(Index:int):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 挙動のまとめ
- 以下の実機の値は、アイテムを 1 つも登録していない granter（置いたまま）での結果。
- アイテムが無いので、どの番号も無効として扱われたと考えられる（確認済み（v44.00 実機）: 1 / 99 と -1 の 2 方向で番号が変わらない）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetNextItem(1) / SetNextItem(99) → GetItemIndex、元に戻す` → `before=0 set1=0 set99=0`

## 注意点
- `Index`は0からアイテム数-1の範囲。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 次に付与するアイテムを`Index`で設定する。無効なインデックスを渡すと何もしない。
setnextitem_example := class(creative_device):
    @editable
    Target:item_granter_device = item_granter_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.SetNextItem(0)
```
