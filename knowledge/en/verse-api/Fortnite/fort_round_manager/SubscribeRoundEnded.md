# fort_round_manager.SubscribeRoundEnded

> Summary: Subscribed callbacks will be invoked when a Fortnite round ends
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Game`

## Declaration
```verse
# Subscribed callbacks will be invoked when a Fortnite round ends
SubscribeRoundEnded<public>(Callback:type {_():void}):cancelable
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `During a round, SubscribeRoundEnded / SubscribeRoundStarted → 0.2 seconds → Cancel (number of calls)` → `ended=0 startedDuringRound=1`
