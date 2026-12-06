# text_block.GetShadowOffset

> 要約: 影が落ちる方向（`?vector2`）を返す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/UI`

## 宣言
```verse
# Gets the direction the shadow is cast.
GetShadowOffset<native><public>():?(/UnrealEngine.com/Temporary/UI:)vector2
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `DefaultShadowOffset := (1,1) で作った text_block` → `initField=(X=1.000000,Y=1.000000)`
