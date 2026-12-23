# fort_item_pickup_interactable_component.Enable

> 要約: このコンポーネントを有効にする。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Itemization`

## 宣言
```verse
Enable<override>():void = external {}
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 確認済み（v44.00 実機、有効化のイベントと CanInteract の変化）: `立方体の entity に付けて → CanInteract → Disable → CanInteract → Enable → DisableItemInteraction → CanInteract → EnableItemInteraction → CanInteract → 外す。呼ばれた override の順` → `can=1 disable=0 enable=1 itemOff=0(enabled=0) itemOn=1 inventory=1 log=added,enable,enable,removing`
