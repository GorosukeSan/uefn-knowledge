# interactable_component.CanInteract

> 要約: 指定した agent がインタラクトできるなら成功。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Returns whether the specified agent can interact.
CanInteract<native><native_callable><public>(Agent:agent)<decides><reads>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `プレイヤーで CanInteract（有効 / Disable 後）` → `enabled=ok disabled=fail`

## 仕様
- `Disable` 後は失敗、`Enable` で成功に戻る（UEFN 実機の記録）。
- `basic_interactable_component` では、全体クールダウン中・個人クールダウン中にも失敗する（どちらも UEFN 実機の記録。`SetRemainingDurationForAgent` を 0 に戻すと成功に戻る）。
- `fort_item_pickup_interactable_component` は `CanInteract` を native で上書きしており、持ち物に入っている held item では失敗する（UEFN 実機の記録）。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# その agent がインタラクトできる component だけ
Usable(Cs:[]interactable_component, A:agent)<reads>:[]interactable_component =
    for (C : Cs, C.CanInteract[A]):
        C

my_interactable := class<final_super>(interactable_component):
    # 親の判定（有効かどうか）に、自前の条件を足す
    CanInteract<override>(Agent:agent)<decides><reads>:void =
        (super:)CanInteract[Agent]
```
