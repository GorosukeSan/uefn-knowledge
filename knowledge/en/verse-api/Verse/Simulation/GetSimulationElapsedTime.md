# Simulation.GetSimulationElapsedTime

> Summary: Get the seconds that have elapsed since the world began simulating
> Applies to: UEFN v44.10 | Module: `/Verse.org/Simulation`

## Declaration
```verse
# Get the seconds that have elapsed since the world began simulating
GetSimulationElapsedTime<native><public>()<transacts>:float
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- v44.00: `Difference with a 0.5-second Sleep in between` → `diff=0.500906 positive=true`
- v44.00: `Difference between GetSecondsSinceEpoch and GetSimulationElapsedTime across Sleep(1.5). Advance during Sleep(0.0) and Sleep(-1.0)` → `epoch=1.512000 sim=1.511297 zero=0.033390 negative=0.000000`

## Example
```verse
using { /Verse.org/Simulation }
Elapsed()<suspends>:float =
    Start := GetSimulationElapsedTime()
    Sleep(0.5)
    GetSimulationElapsedTime() - Start
```
