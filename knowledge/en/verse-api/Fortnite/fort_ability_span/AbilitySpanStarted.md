# fort_ability_span.AbilitySpanStarted

> Summary: Called when the timeline reaches BeginTime. Canceled when the span stops if it is still running; work started with `spawn` keeps running.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Abilities`

## Declaration
```verse
# Called when the timeline reaches BeginTime. Canceled when the span stops if it is still running; work started with `spawn` keeps running.
AbilitySpanStarted<native_callable><public>(AbilityEffect:ability_effect_component)<suspends>:void = external {}
```

## Properties (from the declaration)
- Async (call it in a `<suspends>` context or with `spawn`)
- Called from native code (many of these are meant to be overridden, for example event receivers)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `span (0.2 to 0.6 seconds, waiting 10 seconds inside Started) in AbilityElements → Use → 1 second → call times` → `used=some active=1->0 log=[start@20,stop@60] cancel=fail active=0 log=[start@20,stop@60]`
