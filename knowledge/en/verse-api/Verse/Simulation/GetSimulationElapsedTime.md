# Simulation.GetSimulationElapsedTime

> Summary: Get the seconds that have elapsed since the world began simulating
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Simulation`

## Declaration
```verse
# Get the seconds that have elapsed since the world began simulating
GetSimulationElapsedTime<native><public>()<transacts>:float
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Difference with a 0.5-second Sleep in between` → `diff=0.500906 positive=true`
