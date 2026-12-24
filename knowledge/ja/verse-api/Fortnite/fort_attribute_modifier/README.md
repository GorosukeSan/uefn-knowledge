# fort_attribute_modifier

> 要約: 「どの値を、どう、いくつ変えるか」を1つにまとめたstructです。能力で足を速くしたり、体力の上限を増やしたりするときに書きます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Abilities`

## 使いどころ
[attribute_modifier_span](../fort_ability_attribute_modifier_span/README.md)か[attribute_modifier_point](../fort_ability_attribute_modifier_point/README.md)の`AttributeModifiers`に並べます。2つ入れれば、速さと重力を一度に変えられます。

```verse
array:
    fort_attribute_modifier:
        Attribute := fort_ability_attribute.Speed
        Modifier := fort_ability_attribute_modifier.Multiply
        Value := 1.3
    fort_attribute_modifier:
        Attribute := fort_ability_attribute.Gravity
        Modifier := fort_ability_attribute_modifier.Multiply
        Value := 0.5
```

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
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Attribute` | `fort_ability_attribute` | 変える値（[fort_ability_attribute](../fort_ability_attribute/README.md)）。 |
| `Modifier` | `fort_ability_attribute_modifier` | 変え方（[fort_ability_attribute_modifier](../fort_ability_attribute_modifier/README.md)）。 |
| `Value` | `float` | 足す数、倍率、または置き換える値。 |
