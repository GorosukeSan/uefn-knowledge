# fort_ability_status_effect_burn_point

> 要約: タイムライン上の一点で燃焼のステータス効果を与える要素。`fort_ability_status_effect_point` を継承する。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Abilities`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_ability_status_effect_burn_point<native><public> := class<final>(fort_ability_status_effect_point):
    @editable_number(float) {MinValue := option {0.000000}}
    var DamagePerSecond<native><public>:float = external {}
```

- `@available {MinUploadedAtFNVersion := 4200}`（v42.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `DamagePerSecond` `@editable` | `var DamagePerSecond<native><public>:float = external {}` |  |
