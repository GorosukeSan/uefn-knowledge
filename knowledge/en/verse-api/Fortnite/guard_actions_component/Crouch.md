# guard_actions_component.Crouch

> Summary: Change stance to crouch. Will never complete unless interrupted.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/AI`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Change stance to crouch. Will never complete unless interrupted.
Crouch<native><public>()<suspends>:result(void, ai_action_error_type)
```

## Properties (from the declaration)
- Async (call it in a `<suspends>` context or with `spawn`)
