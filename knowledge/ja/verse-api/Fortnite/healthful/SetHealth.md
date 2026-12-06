# healthful.SetHealth

> 要約: （fort_character など）体力を設定する。最大値を超える値・0 以下の扱いを確認。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Game`

## 宣言
```verse
# Sets the health state of the object to `Health`.
# * Health state will be clamped between 1.0 and `GetMaxHealth`.
# * Health state cannot be directly set to 0.0. To eliminate `healthful` objects use the `damageable.Damage` functions instead.
SetHealth<public>(Health:float)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v43.12 実機）: `SetHealth(50) / 最大 + 100 → 戻す` → `max=100.000000 set50=50.000000 setOverMax=100.000000`
