# color_block.GetColor

> 要約: 色ブロックの色を返す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Gets the widget's color.
GetColor<native><public>():color
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `既定 / DefaultColor := Red の GetColor` → `default=(R=1.000018,G=0.999926,B=0.999927) defaultRed=(R=0.439638,G=0.089699,B=0.017510)`
