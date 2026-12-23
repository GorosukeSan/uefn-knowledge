# fort_ability_point.AbilityPoint

> Summary: Called once when the timeline reaches Time. Canceled when the ability ends if it is still running; work started with `spawn` keeps running.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Abilities`

## Declaration
```verse
# Called once when the timeline reaches Time. Canceled when the ability ends if it is still running; work started with `spawn` keeps running.
AbilityPoint<native_callable><public>(AbilityEffect:ability_effect_component)<suspends>:void = external {}
```

## Properties (from the declaration)
- Async (call it in a `<suspends>` context or with `spawn`)
- Called from native code (many of these are meant to be overridden, for example event receivers)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `point (0.3 seconds) in AbilityElements of fort_template_ability → Use → 1 second → ActiveEffects and the call times (1/100 second)` → `used=some active=1->0 log=[point@30] cancel=fail active=0 log=[point@30]`
