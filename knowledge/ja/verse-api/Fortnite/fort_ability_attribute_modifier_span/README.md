# fort_ability_attribute_modifier_span

> 要約: 能力の一定の間だけ、速さ・重力・体力やシールドの上限を変える要素です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Abilities`

## 使いどころ
「5秒だけ足が速い」のような、始まりと終わりがはっきりした強化に使います。`BeginTime`と`EndTime`で期間を決め、[fort_template_ability](../fort_template_ability/README.md)に入れます。完全な例もそのページにあります。

終わった後も数秒残したいときは、`Duration`を持つ[attribute_modifier_point](../fort_ability_attribute_modifier_point/README.md)を使います。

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
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `AttributeModifiers` | `[]fort_attribute_modifier` | 変える値の一覧（[fort_attribute_modifier](../fort_attribute_modifier/README.md)）。 |
| `ApplyToInstigator` | `logic` | 使った本人に効かせるか。 |
| `ApplyToTargets` | `logic` | 対象に効かせるか。 |
