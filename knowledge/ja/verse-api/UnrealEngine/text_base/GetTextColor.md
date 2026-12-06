# text_base.GetTextColor

> 要約: 文字の色を返す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Gets the color of the displayed text.
GetTextColor<native><public>():color
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `既定 / DefaultTextColor := Green の GetTextColor` → `default=(R=0.000000,G=0.000000,B=0.000000) defaultGreen=(R=0.082672,G=0.175590,B=0.024076)`
