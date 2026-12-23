# health_component.SignalDamaged

> Summary: Signals OnDamaged and broadcasts the native delegate mirror; native because the underlying event signal is no_rollback.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/HealthPipeline`

## Declaration
```verse
# Signals OnDamaged and broadcasts the native delegate mirror;
# native because the underlying event signal is no_rollback.
SignalDamaged<native><protected>(Result:health_adjustment_result)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `<protected>`: can be called only from inside a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SignalDamaged on a health_component derivative → number of OnDamaged calls and the pool values` → `onDamaged=1 hp=100.000000`

## Example
```verse
using { /UnrealEngine.com/HealthPipeline }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

signaldamaged_example := class(health_component):
    Notify(Result:health_adjustment_result)<transacts>:void =
        # OnDamaged の購読者に結果を通知する
        SignalDamaged(Result)
```
