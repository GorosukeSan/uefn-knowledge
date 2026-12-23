# basic_interactable_component.InteractMessage

> 要約: インタラクトの表示文。CanInteract 中は CanInteractMessage、そうでなければ CannotInteractMessage（無ければ失敗）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4020}
InteractMessage<override>(Agent:agent)<decides><reads>:message = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- 基底の関数の上書き
- `@available {MinUploadedAtFNVersion := 4020}`（v40.20 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `既定の InteractMessage（有効 / Disable 後）` → `enabled="Interact" disabled="Cannot Interact"`

## 仕様
- 既定の文言は有効なとき `Interact`、Disable 後は `Cannot Interact`（UEFN 実機の記録）。親の基底（`interactable_component{}`）は `Interact` / `Can't Interact` で、アポストロフィの有無が違う。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Cannot<localizes>:message = "今は使えない"

# クールダウン中は理由を出し分ける派生
my_interactable := class(basic_interactable_component):
    InteractMessage<override>(Agent:agent)<decides><reads>:message =
        if (CanInteract[Agent]):
            (super:)InteractMessage[Agent]
        else:
            Cannot
```
