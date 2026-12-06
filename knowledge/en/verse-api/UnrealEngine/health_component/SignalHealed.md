# health_component.SignalHealed

> Summary: Signals OnHealed and broadcasts the native delegate mirror; native because the underlying event signal is no_rollback.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/HealthPipeline`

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
- Partially verified (v44.00, in the editor): `SignalHealed on a health_component derivative → number of OnHealed calls` → `onHealed=1`
