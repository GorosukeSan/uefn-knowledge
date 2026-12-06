# text_block.GetShadowColor

> 要約: 影の色（`color`）を返す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/UI`

## 宣言
```verse
# Gets the color of the shadow.
GetShadowColor<native><public>():color
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `DefaultShadowColor := 青 で作った text_block` → `initField=(R=0.177392,G=0.096786,B=0.870880)`
