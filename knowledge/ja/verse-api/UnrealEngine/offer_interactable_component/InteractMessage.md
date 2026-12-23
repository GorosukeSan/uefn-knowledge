# offer_interactable_component.InteractMessage

> 要約: `Agent` に表示するインタラクションのメッセージ（`message`）を返す。失敗することがある（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Marketplace`

## 宣言
```verse
InteractMessage<override>(Agent:agent)<decides><reads>:message = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- 基底の関数の上書き

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `シーンの外 → entity に付けて 0.3 秒 → CanInteract・InteractMessage・SucceededEventHandle → Disable（買う操作はしない）` → `offScene can=ok handle=none | inScene can=ok handle=some msg=Inspect offer name / <img id="MTXIcon"/> 100 | disabled can=ok`

## 例
```verse
using { /UnrealEngine.com/Marketplace }
using { /Verse.org/Simulation }

interactmessage_example := class(offer_interactable_component):
    InteractMessage<override>(Agent:agent)<decides><reads>:message =
        (super:)InteractMessage[Agent]
```
