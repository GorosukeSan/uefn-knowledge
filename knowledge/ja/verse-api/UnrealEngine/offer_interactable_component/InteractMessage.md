# offer_interactable_component.InteractMessage

> 要約: `Agent` に表示するインタラクションのメッセージ（`message`）を返す。失敗することがある（`<decides>`）。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Marketplace`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
InteractMessage<override>(Agent:agent)<decides><reads>:message = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- 基底の関数の上書き
