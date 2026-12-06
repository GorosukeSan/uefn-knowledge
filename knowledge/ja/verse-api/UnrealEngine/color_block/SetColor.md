# color_block.SetColor

> 要約: 色ブロックの色を設定する。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Sets the widget's color.
SetColor<native><public>(InColor:color):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `画面に足さずに SetColor(Blue)、画面上で SetColor(sRGB 255,128,0)` → `offScreen(Blue)=(R=0.177392,G=0.096786,B=0.870880) onScreen(255,128,0)=(R=0.522310,G=0.265289,B=0.041586)`
