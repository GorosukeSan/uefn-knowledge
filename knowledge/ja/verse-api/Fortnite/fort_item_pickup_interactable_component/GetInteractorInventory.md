# fort_item_pickup_interactable_component.GetInteractorInventory

> 要約: `Agent` の `inventory_component` を返す。取得できなければ失敗する（`<decides>`）。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Itemization`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
GetInteractorInventory<public>(Agent:agent)<transacts><decides>:inventory_component = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
