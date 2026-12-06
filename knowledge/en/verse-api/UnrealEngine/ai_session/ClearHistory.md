# ai_session.ClearHistory

> Summary: Removes all the history events from the session.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Conversations`

## Declaration
```verse
# Removes all the history events from the session.
ClearHistory<native><public>()<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetAISession → ClearHistory ×2` → `no error`
