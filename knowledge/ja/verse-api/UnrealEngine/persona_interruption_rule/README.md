# persona_interruption_rule

> 要約: AIのNPCが答えている途中で話しかけられたときに、どうするかの指定です。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Conversations`

## 使い方
[persona_component](../persona_component/README.md)の`PromptInterruptionRule`に入れます。次の例は、大事な説明をしている間だけ、割り込みを受け付けないようにします。

（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/Conversations }

SetExplaining(Persona:persona_component, IsExplaining:logic):void =
    if (IsExplaining?):
        set Persona.PromptInterruptionRule = persona_interruption_rule.IgnoreUntilFinished
    else:
        set Persona.PromptInterruptionRule = persona_interruption_rule.InterruptOnPromptStart
```

1回の指示だけ変えたいなら、`PromptToTalk`の2つ目に渡す方法もあります。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4000}
# Defines the way the persona will handle attempts to prompt it while it is processing.
persona_interruption_rule<native><public> := enum<open>:
    # Cannot be interrupted, will ignore any input until the finished.
    IgnoreUntilFinished
    # Will be interrupted immediately when spoken to.
    InterruptOnPromptStart
    # Will interrupt when the response for the interrupting prompt is ready.
    InterruptOnResponseStart
```

## 値
| 値 | 意味 |
| --- | --- |
| `IgnoreUntilFinished` | 話し終えるまで、何を言われても聞かない |
| `InterruptOnPromptStart` | 話しかけられたら、すぐに話をやめる |
| `InterruptOnResponseStart` | 次の答えの用意ができたところで、話をやめる |

## 関連
- [persona_component](../persona_component/README.md)
