# fort_item_pickup_interactable_component.DisableItemInteraction

> 要約: アイテムの操作を無効にする。サブクラスからのみ呼べる（`<protected>`）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Itemization`

## 宣言
```verse
DisableItemInteraction<protected>():void = external {}
```

## 性質（宣言から）
- `<protected>`: 派生クラスの中からだけ呼べる
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `立方体の entity に付けて → CanInteract → Disable → CanInteract → Enable → DisableItemInteraction → CanInteract → EnableItemInteraction → CanInteract → 外す。呼ばれた override の順` → `can=1 disable=0 enable=1 itemOff=0(enabled=0) itemOn=1 inventory=1 log=added,enable,enable,removing`

## 注意点
- `<protected>`。サブクラスからのみ呼べる
