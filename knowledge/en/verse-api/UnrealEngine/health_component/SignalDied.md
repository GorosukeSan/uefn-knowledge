# health_component.SignalDied

> Summary: Signals OnDied and broadcasts the native delegate mirror; native because the underlying event signal is no_rollback.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/HealthPipeline`

## Declaration
```verse
# Signals OnDied and broadcasts the native delegate mirror;
# native because the underlying event signal is no_rollback.
SignalDied<native><protected>()<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `<protected>`: can be called only from inside a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SignalDied x2 at health 100 → number of OnDied, IsAlive, and whether the entity remains` → `onDied=2 aliveAfter=yes entityInScene=yes`
- Partially verified (v44.00, in the editor): `Another observation: number of OnDied calls after 3 calls, pool values (Current/Max) and count, whether the entity remains (at first only IsAlive was checked)` → `3 signals: onDied=3 pool=100.000000/100.000000 pools=1 alive=alive entityInScene=yes`
- Partially verified (v44.00, in the editor): `A different state: call SignalDied after dying from real damage and see how the number of OnDied increases. Then when healing` → `killed by damage: onDied=1 alive=dead hp=0.000000/100.000000 | then SignalDied: onDied=2 alive=dead | then heal 20: alive=alive hp=20.000000/100.000000 onDied=2`

## Notes
- SignalDied changes neither health nor the entity. OnDied fires once per call, and IsAlive stays successful.

## Example
```verse
using { /UnrealEngine.com/HealthPipeline }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

signaldied_example := class(health_component):
    Notify()<transacts>:void =
        SignalDied()
```
