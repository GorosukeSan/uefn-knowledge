# player_ui.RemoveWidget

> 要約: player_ui から widget を外す。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Removes `Widget` from this `player_ui`.
RemoveWidget<native><public>(Widget:widget):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- v44.00: `AddWidget → RemoveWidget、2 回目の RemoveWidget、足していない widget の RemoveWidget` → `added: parent=none root=same | removed: parent=none | removeTwice/neverAdded=no error`
- v44.00: 画面: canvas が全部消えた

## 仕様（宣言）
- 外した widget は破棄されず、`widget` の値として残る。外した後は `GetRootWidget` / `GetParentWidget` が再び失敗する（実機: after RemoveWidget は none）。
- `AddWidget` で足した widget を外す往復は、エラーなく通った（実機: 足して読んで外す）。

## 例
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Hide(PlayerUI:player_ui, Widget:widget):void =
    PlayerUI.RemoveWidget(Widget)
```
