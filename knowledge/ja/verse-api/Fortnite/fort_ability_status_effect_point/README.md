# fort_ability_status_effect_point

> 要約: タイムライン上の一点でステータス効果を与える要素。`fort_ability_timeline_element_point` を継承する。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Abilities`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_ability_status_effect_point<native><public> := class(fort_ability_timeline_element_point):
    @editable_number(float) {MinValue := option {0.000000}}
    var StatusEffectDuration<native><public>:float = external {}
```

- `@available {MinUploadedAtFNVersion := 4200}`（v42.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `StatusEffectDuration` `@editable` | `var StatusEffectDuration<native><public>:float = external {}` |  |
