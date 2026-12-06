# fort_character.PutInStasis

> 要約: キャラクターを止める（動けない・回れない・落ちない、を stasis_args で選ぶ）。ReleaseFromStasis で戻す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
# Puts this `fort_character` into stasis, preventing certain types of movement specified by `Args`.
PutInStasis<public>(Args:stasis_args)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v43.12 実機）: `PutInStasis 中に SetLinearVelocity → 0.3 秒後の移動量 → Release` → `moved=0.000000`
