# fort_round_manager.SubscribeRoundStarted

> Summary: Subscribed callbacks will be invoked in two scenarios: - When a new Fortnite round starts - If a round is ongoing, your callback will be invoked immediately Upon the round ending, all callbacks will be canceled
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Game`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Subscribed callbacks will be invoked in two scenarios:
# - When a new Fortnite round starts
# - If a round is ongoing, your callback will be invoked immediately
# Upon the round ending, all callbacks will be canceled
SubscribeRoundStarted<public>(Callback:type {_()<suspends>:void}):cancelable
```

## Properties (from the declaration)
- Async (call it in a `<suspends>` context or with `spawn`)
