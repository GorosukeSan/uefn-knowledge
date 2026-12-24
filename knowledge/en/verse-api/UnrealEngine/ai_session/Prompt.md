# ai_session.Prompt

> Summary: Sends instructions to the model with the session's full context (personality, pinned facts, history). The response is parsed into response_type, which must be a struct containing only: numeric types, messages, booleans, enums, agents, or structs/arrays of those types. Field names and type names guide the model on how to fill out the structure.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Conversations`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4100}
# Sends instructions to the model with the session's full context (personality, pinned facts, history).
# The response is parsed into response_type, which must be a struct containing only:
# numeric types, messages, booleans, enums, agents, or structs/arrays of those types.
# Field names and type names guide the model on how to fill out the structure.
Prompt<native><public>((local:)Prompt:message, response_type:type)<suspends>:result(response_type, ai_error)
```

## Properties (from the declaration)
- Async (call it in a `<suspends>` context or with `spawn`)
- `@available {MinUploadedAtFNVersion := 4100}` (usable in projects uploaded with v41.00 or later)

## Behavior in the editor
- v43.12: calling it with `string` as the answer type caused an unrecoverable runtime error on the spot, and all Verse in the session stopped. The message is `ErrRuntime_Internal: An internal runtime error occurred. (Structured data request failed - Disallowed type.)` (the same as when a plain class is passed with `RegisterAction`). The type check passes.

## Example
```verse
using { /UnrealEngine.com/Conversations }
using { /Verse.org/SceneGraph }
using { /Verse.org/Chat }
using { /Verse.org/Simulation }

npc_reply := struct:
    Line:message

Ask(Session:ai_session, Question:message)<suspends>:void =
    # The answer is received as a struct (a string is not passed)
    Result := Session.Prompt(Question, npc_reply)
    if (Reply := Result.GetSuccess[]):
        Print(Reply.Line)
    else:
        Print("The AI could not answer properly")
```
