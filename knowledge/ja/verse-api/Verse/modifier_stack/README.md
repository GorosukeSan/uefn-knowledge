# modifier_stack

> 要約: モディファイアを順番に適用するモディファイアスタック（`modifier(t)` を継承）。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4100}
# Modifier stacks provide an ordered application of modifiers.
modifier_stack<native><public>(t:type) := class(modifier(t)):
```

- `@available {MinUploadedAtFNVersion := 4100}`（v41.00 以降にアップロードしたプロジェクトで使える）

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Verse_modifier_stack_Variance_Inherited](Verse_modifier_stack_Variance_Inherited.md) |  |
| [Verse_modifier_stack_Variance](Verse_modifier_stack_Variance.md) |  |
| [Evaluate](Evaluate.md) | Returns a t which is the input evaluated against each modifier in the stack, executed in stack order. |
| [AddModifier](AddModifier.md) | Add a Modifier to the end of the stack, so it is evaluated after all existing modifiers. Returns a cancelable which can |

## 注意点
- 実験的（`@experimental`）な機能。
