# fort_wedge_ability_target_query

> 要約: 前方の扇形にいる相手を、まとめて能力の対象にする選び方です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Abilities`

## 使いどころ
なぎ払いや衝撃波のような、近くを巻き込む能力に使います。`Radius`で届く距離、`Angle`で広さ、`Height`で上下の厚みを決めます。

```verse
# 前方90度、4mまで
set Ability.TargetQuery = option:
    fort_wedge_ability_target_query:
        Targets := array{fort_target_query_affiliation.Hostile}
        Radius := 400.0
        Angle := DegreesToRadians(90.0)
        Height := 200.0
```

`Angle`は度ではなくラジアンです。`90.0`と書くと範囲の外の値になります。周り全部を対象にするなら、上限の約6.283を入れます。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_wedge_ability_target_query<native><public> := class<concrete>(ability_target_query):
    @editable {}
    Targets<native><public>:[]fort_target_query_affiliation = external {}

    @editable_number(float) {MinValue := option {0.000000}}
    Radius<native><public>:float = external {}

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {6.283185}}
    Angle<native><public>:float = external {}

    @available {MinUploadedAtFNVersion := 4300}
    @editable_number(float) {MinValue := option {0.000000}}
    Height<native><public>:float = external {}

    @available {MinUploadedAtFNVersion := 4300}
    @editable {}
    HeightOffset<native><public>:float = external {}
```

- `@available {MinUploadedAtFNVersion := 4200}`（v42.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Targets` | `[]fort_target_query_affiliation` | 対象にしてよい相手（[fort_target_query_affiliation](../fort_target_query_affiliation/README.md)）。 |
| `Radius` | `float` | 届く距離（cm）。 |
| `Angle` | `float` | 扇の開き（ラジアン）。0〜約6.283。 |
| `Height` | `float` | 上下の厚み（cm）。 |
| `HeightOffset` | `float` | 扇を上下にずらす量（cm）。 |
