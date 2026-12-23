# modifier_stack

> 要約: モディファイアを順番に適用するモディファイアスタック（`modifier(t)` を継承）。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4100}
# Modifier stacks provide an ordered application of modifiers.
modifier_stack<native><public>(t:type) := class(modifier(t)):
    @available {MinUploadedAtFNVersion := 4210}
    (/Verse.org/Verse/modifier_stack:)Verse_modifier_stack_Variance_Inherited<private>(:t):tuple(t) = external {}

    (/Verse.org/Verse/modifier_stack:)Verse_modifier_stack_Variance<private>(:t, :t, :t, :t, :t):tuple(t, t, t, t, t) = external {}

    # Returns a t which is the input evaluated against each modifier in the stack, executed in stack order.
    Evaluate<override>(InValue:t)<reads>:t = external {}

    # Add a Modifier to the end of the stack, so it is evaluated after all existing modifiers.
    # Returns a cancelable which can be used to remove Modifier from the stack.
    AddModifier<public>(Modifier:modifier(t))<transacts>:cancelable = external {}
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
- 公式ドキュメント（https://dev.epicgames.com/documentation/fortnite/build-reusable-steps-with-the-modifier-stack-api-in-fortnite 。実機ではない）: stack の途中や先頭へ modifier を差し込む方法は無い。後ろに回したい modifier を Cancel して、新しいものの後で積み直す（Cancel の cancelable を配列で持っておく）。`AddModifier` は常に末尾に足す。Cancel した分の代わりは入らず、残りの modifier がそのまま評価される。
