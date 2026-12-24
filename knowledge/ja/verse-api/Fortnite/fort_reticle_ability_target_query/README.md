# fort_reticle_ability_target_query

> 要約: 照準の先にいる相手を、能力の対象にする選び方です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Abilities`

## 使いどころ
[fort_template_ability](../fort_template_ability/README.md)の`TargetQuery`に入れます。狙った1人を回復する、指した敵を燃やす、のような能力向けです。まとめて巻き込みたいときは[扇形](../fort_wedge_ability_target_query/README.md)にします。

```verse
set Ability.TargetQuery = option:
    fort_reticle_ability_target_query:
        Targets := array{fort_target_query_affiliation.Hostile}
        Range := 2000.0
```

対象が最初から決まっているなら照準は要りません。`ability_context`の`Targets`に直接入れます。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_reticle_ability_target_query<native><public> := class<concrete>(ability_target_query):
    @editable {}
    Targets<native><public>:[]fort_target_query_affiliation = external {}

    @editable_number(float) {MinValue := option {0.000000}}
    Range<native><public>:float = external {}
```

- `@available {MinUploadedAtFNVersion := 4200}`（v42.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Targets` | `[]fort_target_query_affiliation` | 対象にしてよい相手（[fort_target_query_affiliation](../fort_target_query_affiliation/README.md)）。 |
| `Range` | `float` | 届く距離（cm）。 |
