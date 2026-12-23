# offer_interactable_component.CanInteract

> 要約: `Agent` がインタラクションできるかを返す。できれば成功し、できなければ失敗する（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Marketplace`

## 宣言
```verse
CanInteract<native><native_callable><override>(Agent:agent)<decides><reads>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- 基底の関数の上書き
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `シーンの外 → entity に付けて 0.3 秒 → CanInteract・InteractMessage・SucceededEventHandle → Disable（買う操作はしない）` → `offScene can=ok handle=none | inScene can=ok handle=some msg=Inspect offer name / <img id="MTXIcon"/> 100 | disabled can=ok`

## 例
```verse
using { /UnrealEngine.com/Marketplace }
using { /Verse.org/Simulation }

caninteract_example := class(offer_interactable_component):
    CanInteract<override>(Agent:agent)<decides><reads>:void =
        (super:)CanInteract[Agent]
```
