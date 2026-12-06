# fort_item_pickup_interactable_component.CanInteract

> 要約: `Agent` がこのアイテムピックアップを操作できるか判定する。操作できなければ失敗する（`<decides>`）。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Itemization`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
CanInteract<native><override>(Agent:agent)<decides><reads>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- 基底の関数の上書き
