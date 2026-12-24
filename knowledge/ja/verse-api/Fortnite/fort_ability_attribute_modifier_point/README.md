# fort_ability_attribute_modifier_point

> 要約: ある瞬間から決まった秒数だけ、速さや体力の上限などを変える要素です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Abilities`

## 使いどころ
能力そのものは短く終わり、効き目だけを`Duration`秒残す作りに向いています。能力の長さと効き目の長さが同じなら、[attribute_modifier_span](../fort_ability_attribute_modifier_span/README.md)の方が分かりやすくなります。

使った人に効かせるか、対象に効かせるかは2つの`logic`で選びます。仲間を速くする能力なら`ApplyToTargets := true`にして、対象は能力の`TargetQuery`か`ability_context`の`Targets`で決めます。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_ability_attribute_modifier_point<native><public> := class<concrete><final>(fort_ability_timeline_element_point):
    @editable {}
    AttributeModifiers<native><public>:[]fort_attribute_modifier = external {}

    @editable {}
    ApplyToInstigator<native><public>:logic = external {}

    @editable {}
    ApplyToTargets<native><public>:logic = external {}

    @editable_number(float) {MinValue := option {0.000000}}
    Duration<native><public>:float = external {}
```

- `@available {MinUploadedAtFNVersion := 4200}`（v42.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `AttributeModifiers` | `[]fort_attribute_modifier` | 変える値の一覧（[fort_attribute_modifier](../fort_attribute_modifier/README.md)）。 |
| `ApplyToInstigator` | `logic` | 使った本人に効かせるか。 |
| `ApplyToTargets` | `logic` | 対象に効かせるか。 |
| `Duration` | `float` | 効き目が続く秒数。 |

## 関連
- [fort_template_ability](../fort_template_ability/README.md)
