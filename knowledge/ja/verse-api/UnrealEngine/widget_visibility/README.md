# widget_visibility

> 要約: `widget.SetVisibility` で、ウィジェットをどう表示するかを決める列挙型。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Used by `widget.SetVisibility` determine how a `widget` is shown in the user interface.
widget_visibility<native><public> := enum:
    # The `widget` is visible and occupies layout space.
    Visible
    # The `widget` is invisible and does not occupy layout space.
    Collapsed
    # The `widget` is invisible and occupies layout space.
    Hidden
```

## 実機での挙動
- 確認済み（v44.00 実機、画面に足さないときと足したときの 2 つの状態で一致）: `既定 → 親を Collapsed → 親を Hidden → 親を Visible → 子を Collapsed（子・親の GetVisibility）` → `start child=Visible parent=Visible | parentCollapsed child=Visible parent=Collapsed | parentHidden child=Visible parent=Hidden | parentVisible child=Visible parent=Visible | childCollapsed child=Collapsed parent=Visible`

## 仕様（宣言）
- `Visible`: 見えて、レイアウトの場所も取る。既定値（実機: 何も設定しない widget の `GetVisibility` は `Visible`）。
- 親に `Hidden` / `Collapsed` を設定しても、子の `GetVisibility` は子自身の値（既定 `Visible`）のまま（実機）。
