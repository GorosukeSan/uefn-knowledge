# fort_range_damage_multiplier

> 要約: 距離に応じたダメージ倍率を定義する構造体。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Armory`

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
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Range` `@editable` | `Range<native><public>:float = external {}` | The distance at which to apply the damage multiplier |
| `DamageMultiplier` `@editable` | `DamageMultiplier<native><public>:float = external {}` | The multiplier applied to the damage at the specified range |
