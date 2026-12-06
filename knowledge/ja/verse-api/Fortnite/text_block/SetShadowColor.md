# text_block.SetShadowColor

> 要約: 影の色を設定する。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/UI`

## 宣言
```verse
# Sets the color of the shadow.
SetShadowColor<native><public>(InColor:color):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `既定 → 赤` → `default=(R=0.000000,G=0.000000,B=0.000000) set=(R=0.439638,G=0.089699,B=0.017510)`
