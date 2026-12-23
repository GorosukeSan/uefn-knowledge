# interactable_component.InteractMessage

> 要約: プレイヤーに見せるインタラクトの状態の文言を返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Returns an appropriate message to display to players to communicate the current state of the interactable.
InteractMessage<native><native_callable><public>(Agent:agent)<decides><reads>:message
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `interactable_component{}（basic でない）の既定の InteractMessage（有効 / Disable 後）` → `enabled="Interact" disabled="Can't Interact"`

## 仕様
- 宣言は `InteractMessage<native><native_callable><public>(Agent:agent)<decides><reads>:message`。agent ごとに、プレイヤーへ見せる状態の文言を返す。
- 基底の既定は、有効なとき `Interact`、Disable 後は `Can't Interact`（UEFN 実機の記録）。`basic_interactable_component` の既定は `Interact` / `Cannot Interact`（別の文言）。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Interact<localizes>:message = "調べる"

my_interactable := class<final_super>(interactable_component):
    InteractMessage<override>(Agent:agent)<decides><reads>:message =
        CanInteract[Agent]
        Interact
```
