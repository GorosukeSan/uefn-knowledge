# text_block.SetShadowOpacity

> 要約: 文字の影（オフセット・色・不透明度）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/UI`

## 宣言
```verse
# Sets the opacity of the shadow.
SetShadowOpacity<native><public>(InOpacity:type {_X:float where 0.000000 <= _X, _X <= 1.000000}):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v43.12 実機）: `text_block の既定の影オフセットと SetShadowOpacity(0.5)` → `offsetDefault=none opacity=0.500000`
