# fort_wedge_ability_target_query

> 要約: くさび形の範囲を探すアビリティのターゲットクエリ。`ability_target_query` を継承する。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Abilities`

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
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Targets` `@editable` | `Targets<native><public>:[]fort_target_query_affiliation = external {}` |  |
| `Radius` `@editable` | `Radius<native><public>:float = external {}` |  |
| `Angle` `@editable` | `Angle<native><public>:float = external {}` |  |
| `Height` `@editable` | `Height<native><public>:float = external {}` |  |
| `HeightOffset` `@editable` | `HeightOffset<native><public>:float = external {}` |  |
