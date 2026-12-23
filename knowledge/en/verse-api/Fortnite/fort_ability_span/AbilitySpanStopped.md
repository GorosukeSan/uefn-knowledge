# fort_ability_span.AbilitySpanStopped

> Summary: Called when the timeline reaches EndTime, or when the ability ends first (including for an EndTime of Inf). Canceled when the ability ends if it is still running; work started with `spawn` keeps running.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Abilities`

## Declaration
```verse
# Called when the timeline reaches EndTime, or when the ability ends first (including for an EndTime of Inf). Canceled when the ability ends if it is still running; work started with `spawn` keeps running.
AbilitySpanStopped<native_callable><public>(AbilityEffect:ability_effect_component)<suspends>:void = external {}
```

## Properties (from the declaration)
- Async (call it in a `<suspends>` context or with `spawn`)
- Called from native code (many of these are meant to be overridden, for example event receivers)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `span (0.2 to 5 seconds) → Use → Cancel(ability_ended) at 0.5 seconds → is Stopped called?` → `used=some active=1->1 log=[start@20,stop@-69028] cancel=ok active=0 log=[start@20,stop@-69028]`
