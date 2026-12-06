# widget.GetVisibility

> 要約: 表示状態（Visible / Collapsed / Hidden）を返す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Returns the current `widget_visibility` state.
GetVisibility<native><public>():widget_visibility
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `既定 / SetVisibility(Hidden) 後 / 親を Collapsed にしたときの子の GetVisibility` → `default=Visible afterHidden=Hidden childWhenParentCollapsed=Hidden`
