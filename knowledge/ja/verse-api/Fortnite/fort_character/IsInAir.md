# fort_character.IsInAir

> 要約: `fort_character` が空中に立っている状態なら成功する（`<decides>`）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
# Succeeds if this `fort_character` is standing in the air.
IsInAir<public>()<transacts><decides>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `キャラクターを 20m 上へ TeleportTo して 0.1 秒後（空中）→ 2 秒後（着地）に Is〜[]` → `air=1 falling=1 ground=0 velUp=-7.645139 | later air=0 ground=1`
