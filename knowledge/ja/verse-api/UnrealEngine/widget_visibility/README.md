# widget_visibility

> 要約: `widget.SetVisibility` で、ウィジェットをどう表示するかを決める列挙型。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Temporary/UI`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Used by `widget.SetVisibility` determine how a `widget` is shown in the user interface.
widget_visibility<native><public> := enum:
```

## 値
```verse
Visible  # The `widget` is visible and occupies layout space.
Collapsed  # The `widget` is invisible and does not occupy layout space.
Hidden  # The `widget` is invisible and occupies layout space.
```
