# widget.GetVisibility

> 要約: 表示状態（Visible / Collapsed / Hidden）を返す。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Returns the current `widget_visibility` state.
GetVisibility<native><public>():widget_visibility
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `既定 / SetVisibility(Hidden) 後 / 親を Collapsed にしたときの子の GetVisibility` → `default=Visible afterHidden=Hidden childWhenParentCollapsed=Hidden`（子に自分で Hidden を書いた後だったため、親の影響は見えていない）
- 確認済み（v44.00 実機、画面に足さないときと足したときの 2 つの状態で一致）: `画面に足さない canvas と子: 既定 → 親を Collapsed → 親を Hidden → 親を Visible → 子を Collapsed（子・親の GetVisibility）` → `start child=Visible parent=Visible | parentCollapsed child=Visible parent=Collapsed | parentHidden child=Visible parent=Hidden | parentVisible child=Visible parent=Visible | childCollapsed child=Collapsed parent=Visible`
- 確認済み（v44.00 実機、画面に足さないときと足したときの 2 つの状態で一致）: `同じ並びを player_ui に足した canvas で（最後に外す）` → `start child=Visible parent=Visible | parentCollapsed child=Visible parent=Collapsed | parentHidden child=Visible parent=Hidden | parentVisible child=Visible parent=Visible | childCollapsed child=Collapsed parent=Visible`

## 仕様（宣言）
- `SetVisibility` で書いた値がそのまま読める（実機: Hidden を書いて Hidden が読めた）。
- 既定値は `Visible`（実機）。画面に足す前の widget でも読める。
- 子の `GetVisibility` は子自身に書いた値だけを返し、親の表示状態の影響を受けない（実機: 親を `Collapsed` / `Hidden` にしても子は `Visible` のまま。画面に足した canvas でも同じ）。子が実際に見えているかは、親もたどって調べる。以前の `childWhenParentCollapsed=Hidden` は、その前に子へ書いた `Hidden` が読めていただけ。

## 例
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

IsShown(Item:widget):logic =
    Visibility := Item.GetVisibility()
    if (Visibility = widget_visibility.Visible):
        true
    else:
        false
```
