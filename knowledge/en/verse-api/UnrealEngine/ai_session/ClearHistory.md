# ai_session.ClearHistory

> Summary: Removes all the history events from the session.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Conversations`

## Declaration
```verse
# Removes all the history events from the session.
ClearHistory<native><public>()<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- v44.00: `GetAISession → ClearHistory ×2` → `no error`

## Example
```verse
using { /UnrealEngine.com/Conversations }
using { /Verse.org/SceneGraph }
using { /Verse.org/Chat }
using { /Verse.org/Simulation }

Reset(Session:ai_session)<transacts>:void =
    # Clear the conversation history and start over
    Session.ClearHistory()
```
