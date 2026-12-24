# fort_range_damage_multiplier

> 要約: 「この距離なら威力は何倍」を1つ表すstructです。いくつか並べて、離れるほど弱くなる銃を作ります。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Armory`

## 使いどころ
[fort_trace_weapon_component](../fort_trace_weapon_component/README.md)の`SetRangeDamageMultiplier`へ配列で渡します。渡すと元の並びと入れ替わるので、必要な距離は全部書いてください。`assault_rifle_template`には最初から5つ入っています（v44.00）。

```verse
Weapon.SetRangeDamageMultiplier(array:
    fort_range_damage_multiplier{Range := 0.0, DamageMultiplier := 1.0}
    fort_range_damage_multiplier{Range := 5000.0, DamageMultiplier := 0.6}
    fort_range_damage_multiplier{Range := 10000.0, DamageMultiplier := 0.3}
)
```

## 宣言
```verse
# Struct that defines a range based damage multiplier
fort_range_damage_multiplier<native><public> := struct<concrete>:
    @editable_number(float) {MinValue := option {0.000000}}
    # The distance at which to apply the damage multiplier
    Range<native><public>:float = external {}

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10.000000}}
    # The multiplier applied to the damage at the specified range
    DamageMultiplier<native><public>:float = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Range` | `float` | この倍率を当てはめる距離。 |
| `DamageMultiplier` | `float` | 威力の倍率。0〜10。 |
