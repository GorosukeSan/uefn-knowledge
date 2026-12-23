# widget.SetVisibility

> 要約: widget の表示状態（Visible / Collapsed / Hidden）を設定する。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Shows or hides the `widget` without removing itself from the containing `player_ui`.
# See `widget_visibility` for details.
SetVisibility<native><public>(InVisibility:widget_visibility):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- v44.00: `SetVisibility(Collapsed) / SetEnabled(false) → Get` → `vis=Collapsed enabled=false`
- v44.00: `既定 → 親を Collapsed → 親を Hidden → 親を Visible → 子を Collapsed（子・親の GetVisibility）` → `start child=Visible parent=Visible | parentCollapsed child=Visible parent=Collapsed | parentHidden child=Visible parent=Hidden | parentVisible child=Visible parent=Visible | childCollapsed child=Collapsed parent=Visible`

## 仕様（宣言）
- 親に `SetVisibility` しても、子の `GetVisibility` は変わらない（実機: 親を `Collapsed` / `Hidden` にしても子は `Visible`）。子の値は子に書いたときだけ変わる。

## 例
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Hide(Item:widget):void =
    # Collapsed は場所も詰める。Hidden は場所を残す
    Item.SetVisibility(widget_visibility.Collapsed)
```
