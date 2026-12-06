# fort_character.IsActive

> 要約: `fort_character` がワールド内にいて倒されていなければ成功する（`<decides>`）。非アクティブだと多くのキャラクター操作は黙って失敗するため、その場合を扱いたいなら `IsActive` で確認する。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
# Succeeds if this `fort_character` is in the world and has not been eliminated. Most fort_character actions will silently fail if this fails. Please test IsActive if you want to handle these failure cases rather than allow them to silently fail.
IsActive<public>()<transacts><decides>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `スポーンして立っている状態で各 Is〜[]` → `active=1 ground=1 air=0 falling=0 crouch=0 water=0 glide=0 fly=0 dbno=0 vulnerable=1`

## 注意点
- 非アクティブだと多くの操作が黙って失敗する
