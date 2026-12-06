# health_adjustment_modifier_stack

> 要約: 体力調整モディファイアを順番に適用するスタック。それ自体もモディファイアなので入れ子にできる。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/HealthPipeline`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# An ordered stack of health adjustment modifiers.
# Itself a modifier, so stacks nest; the Pre/PostEvaluate broadcasts forward evaluation state down the chain.
health_adjustment_modifier_stack<public> := class(modifier_stack(health_adjustment_entry)):
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [AddModifier](AddModifier.md) |  |
| [PreEvaluate](PreEvaluate.md) |  |
| [PostEvaluate](PostEvaluate.md) |  |

## 注意点
- 実験的（`@experimental`）な機能。
