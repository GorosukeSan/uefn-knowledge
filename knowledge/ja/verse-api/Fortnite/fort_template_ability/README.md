# fort_template_ability

> 要約: `fort_template_ability_effect` を使うテンプレートのアビリティ。`ActiveEffects` と `SpecHandle` を持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Abilities`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_template_ability<native><public> := class(ability(ability_context, fort_template_ability_effect)):
```

- `@available {MinUploadedAtFNVersion := 4200}`（v42.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `ActiveEffects` | `var ActiveEffects<override>:[]fort_template_ability_effect = external {}` |  |
| `InputTrigger` `@editable` | `var InputTrigger<native><public>:?input_action(logic) = external {}` |  |
| `TargetQuery` `@editable` | `var TargetQuery<native><public>:?ability_target_query = external {}` |  |
| `AbilityElements` `@editable` | `var AbilityElements<native><public>:[](/Verse.org:)Timeline.timeline_element = external {}` |  |
| `SpecHandle` | `var SpecHandle<native><public>:fort_ability_spec_handle = external {}` |  |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [MakeContext](MakeContext.md) |  |
| [MakeAbility](MakeAbility.md) |  |
| [OnRep_SpecHandle](OnRep_SpecHandle.md) |  |
