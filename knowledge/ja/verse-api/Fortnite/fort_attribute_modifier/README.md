# fort_attribute_modifier

> 要約: Fortnite の属性に対する修飾を表す構造体。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Abilities`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_attribute_modifier<native><public> := struct<concrete>:
    @editable {}
    Attribute<native><public>:fort_ability_attribute = external {}

    @editable {}
    Modifier<native><public>:fort_ability_attribute_modifier = external {}

    @editable {}
    Value<native><public>:float = external {}
```

- `@available {MinUploadedAtFNVersion := 4200}`（v42.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Attribute` `@editable` | `Attribute<native><public>:fort_ability_attribute = external {}` |  |
| `Modifier` `@editable` | `Modifier<native><public>:fort_ability_attribute_modifier = external {}` |  |
| `Value` `@editable` | `Value<native><public>:float = external {}` |  |
