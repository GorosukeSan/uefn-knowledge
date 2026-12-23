# fort_template_ability

> 要約: `fort_template_ability_effect` を使うテンプレートのアビリティ。`ActiveEffects` と `SpecHandle` を持つ。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Abilities`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_template_ability<native><public> := class(ability(ability_context, fort_template_ability_effect)):
    var ActiveEffects<override>:[]fort_template_ability_effect = external {}

    MakeContext<override>()<transacts>:ability_context = external {}

    MakeAbility<override>()<transacts>:fort_template_ability_effect = external {}

    @editable {}
    var InputTrigger<native><public>:?input_action(logic) = external {}

    @editable {}
    var TargetQuery<native><public>:?ability_target_query = external {}

    @editable {}
    var AbilityElements<native><public>:[](/Verse.org:)Timeline.timeline_element = external {}

    var SpecHandle<native><public>:fort_ability_spec_handle = external {}

    OnRep_SpecHandle<native><public>():void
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

## 実機での挙動
- Verse だけで素材を渡し、キャラクターの部位に出せる。`EndTime := Inf` はすぐ終わる（確認済み（v44.10 実機））。→ AbilityParticles
