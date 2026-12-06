# damageable.Damage

> 要約: ダメージを与える（シールドから減る）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Game`

## 宣言
```verse
# Damage the `damageable` object anonymously by `Amount`. Setting `Amount` to less than 0 will cause no damage.
# Use `Damage(:damage_args):void` when damage is being applied from a known instigator and source.
Damage<public>(Amount:float):void

# Damage the `damageable` object by `Args.Amount`. Setting `Amount` to less than 0 will cause no damage.
Damage<public>(Args:damage_args):void
```

- オーバーロード: 2 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v43.12 実機）: `シールド 50 にして Damage(20) → シールドと体力` → `shield50-dmg20=30.000000 health=100.000000->100.000000`
