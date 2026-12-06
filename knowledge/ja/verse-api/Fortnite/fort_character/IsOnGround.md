# fort_character.IsOnGround

> 要約: 地面に立っていれば成功（ほかに IsInAir / IsFalling / IsCrouching / IsInWater / IsGliding / IsFlying / IsDownButNotOut / IsActive）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
# Succeeds if this `fort_character` is standing on the ground.
IsOnGround<public>()<transacts><decides>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v43.12 実機）: `立っている状態で各 Is〜[]` → `active=1 ground=1 air=0 falling=0 crouch=0 water=0 glide=0 fly=0 dbno=0`
