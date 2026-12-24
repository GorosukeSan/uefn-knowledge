# persona_interruption_rule

> Summary: What an AI character does when someone speaks to it while it is still answering.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Conversations`

## How to use it
Set it on `PromptInterruptionRule` of a [persona_component](../persona_component/README.md). This refuses interruptions only while the character explains something important.

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/Conversations }

SetExplaining(Persona:persona_component, IsExplaining:logic):void =
    if (IsExplaining?):
        set Persona.PromptInterruptionRule = persona_interruption_rule.IgnoreUntilFinished
    else:
        set Persona.PromptInterruptionRule = persona_interruption_rule.InterruptOnPromptStart
```

To change it for a single prompt, you can also pass it as the second argument of `PromptToTalk`.

## Declaration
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

## Values
| Value | Meaning |
| --- | --- |
| `IgnoreUntilFinished` | Ignores everything until it has finished |
| `InterruptOnPromptStart` | Stops as soon as someone speaks to it |
| `InterruptOnResponseStart` | Stops when the next answer is ready |

## Related
- [persona_component](../persona_component/README.md)
