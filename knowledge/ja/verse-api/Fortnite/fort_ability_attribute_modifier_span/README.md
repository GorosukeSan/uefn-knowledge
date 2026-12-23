# fort_ability_attribute_modifier_span

> 要約: タイムライン上の区間で属性を修飾する要素。`fort_ability_timeline_element_span` を継承する。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Abilities`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_ability_attribute_modifier_span<native><public> := class<concrete><final>(fort_ability_timeline_element_span):
    @editable {}
    AttributeModifiers<native><public>:[]fort_attribute_modifier = external {}

    @editable {}
    ApplyToInstigator<native><public>:logic = external {}

    @editable {}
    ApplyToTargets<native><public>:logic = external {}
```

- `@available {MinUploadedAtFNVersion := 4200}`（v42.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `AttributeModifiers` `@editable` | `AttributeModifiers<native><public>:[]fort_attribute_modifier = external {}` |  |
| `ApplyToInstigator` `@editable` | `ApplyToInstigator<native><public>:logic = external {}` |  |
| `ApplyToTargets` `@editable` | `ApplyToTargets<native><public>:logic = external {}` |  |
