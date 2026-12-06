# fort_item_pickup_interactable_component.OnRemovingFromScene

> 要約: コンポーネントがシーンから取り除かれるときに呼ばれる。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Itemization`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
OnRemovingFromScene<override>():void = external {}
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
