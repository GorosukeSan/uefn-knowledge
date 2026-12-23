# health_component.SignalHealed

> Summary: Signals OnHealed and broadcasts the native delegate mirror; native because the underlying event signal is no_rollback.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/HealthPipeline`

## Declaration
```verse
# Signals OnHealed and broadcasts the native delegate mirror;
# native because the underlying event signal is no_rollback.
SignalHealed<native><protected>(Result:health_adjustment_result)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `<protected>`: can be called only from inside a derived class

## Behavior in the editor
- v44.00: `SignalHealed on a health_component derivative → number of OnHealed calls` → `onHealed=1`

## Example
```verse
using { /UnrealEngine.com/HealthPipeline }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

signalhealed_example := class(health_component):
    Notify(Result:health_adjustment_result)<transacts>:void =
        SignalHealed(Result)
```
