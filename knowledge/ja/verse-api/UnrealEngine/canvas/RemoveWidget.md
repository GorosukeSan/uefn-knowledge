# canvas.RemoveWidget

> 要約: canvas から widget を外す。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Removes a slot containing the given widget.
RemoveWidget<native><public>(Widget:widget):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `AddWidget → RemoveWidget、もう一度 RemoveWidget、子でない widget の RemoveWidget` → `afterRemove parent=none slotsField=0 removeTwice/notChild=no error`
- 確認済み（v44.00 実機、Get の読み返しと、画面の前後）: 画面: 外したボタンだけ消えた

## 仕様（宣言）
- 実機: 外した後の親は none。`Slots` は 0 のまま。
- 実機: 同じ widget をもう一度 `RemoveWidget` しても、子でない widget を渡しても、エラーにならなかった（何も起きない）。呼ぶ側で「入っているか」を確かめる必要は無い。

## 例
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Remove(Root:canvas, Item:widget):void =
    Root.RemoveWidget(Item)
```
