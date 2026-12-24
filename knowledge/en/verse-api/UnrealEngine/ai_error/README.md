# ai_error

> Summary: Error that tells why an AI conversation failed. It has four kinds: throttled, timed out, moderated and too long.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Conversations`

## When to use it
You receive it from the result of [ai_session.Prompt](../ai_session/README.md) and from `PromptFailureEvent` of [persona_component](../persona_component/README.md).

The AI does not always answer. Prepare a fixed line so that a conversation does not stall, and decide by the reason whether to try again. If the reason does not matter, handling the case where `GetSuccess[]` fails is enough.

## How to use it
The error arrives typed as the parent `ai_error`. Cast it, as in `ai_throttled_error[Error]`, to find out which kind it is.

```verse
using { /UnrealEngine.com/Conversations }
using { /Verse.org/Chat }
using { /Verse.org/Simulation }

npc_line := struct:
    Text:message

# Gets an answer. Waits and tries again only when throttled or timed out
AskWithRetry(Session:ai_session, Question:message)<suspends>:?npc_line =
    var Tries:int = 0
    loop:
        Result := Session.Prompt(Question, npc_line)
        if (Line := Result.GetSuccess[]):
            return option{Line}
        set Tries += 1
        if (Tries >= 3):
            return false
        if (Error := Result.GetError[]):
            if (ai_throttled_error[Error]):
                Sleep(5.0)
            else if (ai_timeout_error[Error]):
                Sleep(1.0)
            else:
                # If the content or length is the cause, the same text will not pass on a retry
                return false
```
(type-checked, v44.10)

| Type | What happened | What to do |
| --- | --- | --- |
| `ai_throttled_error` | Limited, for example by too many calls | Wait before calling again |
| `ai_timeout_error` | No answer came back in time | Call again, or carry on with a fixed line |
| `ai_moderated_error` | Stopped by content moderation | Ask in a different way, or carry on with a fixed line |
| `ai_character_limit_error` | Hit the character limit | Shorten the text you pass |

`Message` holds a description. Printing it while debugging makes the cause easier to track down.

## Behavior and notes
An `ai_error` that is none of the four kinds can also arrive, so always write an `else` branch.

Passing `string` as the response type does not give this error. On v43.12 it raised a runtime error on the spot and stopped all Verse in the session. Receive answers in a struct with fields such as `message`.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
ai_error<native><public> := class<castable>:
    Message<native><public>:message

@available {MinUploadedAtFNVersion := 4000}
ai_timeout_error<native><public> := class(ai_error):

@available {MinUploadedAtFNVersion := 4000}
ai_throttled_error<native><public> := class(ai_error):

@available {MinUploadedAtFNVersion := 4000}
ai_moderated_error<native><public> := class(ai_error):

@available {MinUploadedAtFNVersion := 4000}
ai_character_limit_error<native><public> := class(ai_error):
```

## Related
- [Talking NPCs](../../../uefn/04_Gameplay_Platform/ConversationsAndPersonaNpc.md)
