# fort_character.ReleaseFromStasis

> 要約: `fort_character` をスタシスから解放する。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
# Release this `fort_character` from stasis.
ReleaseFromStasis<public>()<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `PutInStasis → SetLinearVelocity(上 1500) → 0.3 秒の上昇量 → Release → もう一度` → `inStasisRose=0.000000 releasedRose=0.000000`
