# fort_item_pickup_interactable_component.OnInteractionSucceeded

> 要約: `Agent` による操作が成功したときに呼ばれる。サブクラスからのみ呼べる（`<protected>`）。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Itemization`

## 宣言
```verse
OnInteractionSucceeded<protected>(Agent:agent):void = external {}
```

## 性質（宣言から）
- `<protected>`: 派生クラスの中からだけ呼べる
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 注意点
- `<protected>`。サブクラスからのみ呼べる
