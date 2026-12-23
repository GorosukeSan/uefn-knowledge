# health_component.IsAlive

> Summary: Succeeds while the component is alive; override to change the gate.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/HealthPipeline`

## Declaration
```verse
# Succeeds while the component is alive; override to change the gate.
IsAlive<public>()<decides><reads>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- v44.00: `IsAlive with no pools / only a pool of 0 / pools of 0 and 10` → `noPools=dead onlyZeroPool=dead zero+10Pools=alive`
- v44.00: `Boundary inputs: IsAlive with a single pool of just above 0 (0.0001), negative (-5), over the max (300/100), and max 0 (10/0)` → `pool 0.0001/100=alive | pool -5/100=dead | pool 300/100=alive | pool 10/0=alive`
- v44.00: `Round trip and a different construction: add a pool of 10 and remove it. Send damage 500 to a pool of 100 to make it 0 and bring it back with heal 10 (do not set Current to 0 directly)` → `pool 10 added=alive | after RemoveHealthPool=dead | killed by damage 500: dead hp=0.000000/100.000000 | then heal 10: alive hp=10.000000/100.000000`

## Notes
- It is treated as dead both when there are no pools at all and when there are only pools with 0.

## Example
```verse
using { /UnrealEngine.com/HealthPipeline }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Report(Health:health_component):void =
    if (Health.IsAlive[]):
        Print("alive")
    else:
        Print("dead")
```
