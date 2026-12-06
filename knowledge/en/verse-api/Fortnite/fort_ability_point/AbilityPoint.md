# fort_ability_point.AbilityPoint

> Summary: Called once when the timeline reaches Time. Canceled when the ability ends if it is still running; work started with `spawn` keeps running.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Abilities`

## Declaration
```verse
# Called once when the timeline reaches Time. Canceled when the ability ends if it is still running; work started with `spawn` keeps running.
AbilityPoint<native_callable><public>(AbilityEffect:ability_effect_component)<suspends>:void = external {}
```

## Properties (from the declaration)
- Async (call it in a `<suspends>` context or with `spawn`)
- Called from native code (many of these are meant to be overridden, for example event receivers)

## Behavior in the editor
(Unverified)
