# Verse.GetSecondsSinceEpoch

> Summary: Returns the number of seconds since January 1, 1970 UTC, ignoring leap seconds. I.e, this function implements Unix time. This function always returns the same value within the same transaction.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## Declaration
```verse
# Returns the number of seconds since January 1, 1970 UTC, ignoring leap seconds. I.e, this function implements Unix time. This function always returns the same value within the same transaction.
GetSecondsSinceEpoch<native><public>()<reads>:float
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- v44.00: `Value of GetSecondsSinceEpoch()` → `plausible 1796534622.484000`
- v44.00: `Fraction (millisecond steps)` → `ms=727.999926 sec=0.728000`
- v44.00: `Difference between GetSecondsSinceEpoch and GetSimulationElapsedTime across Sleep(1.5). Advance during Sleep(0.0) and Sleep(-1.0)` → `epoch=1.512000 sim=1.511297 zero=0.033390 negative=0.000000`

## Notes
- In UEFN it is updated every frame. UEFN, in the editor (v44.00): difference 0 for 2 consecutive calls, 0.033 (1 frame) after `Sleep(0.0)`, 1.035 after `Sleep(1.0)`, and 0 before and after a loop of 200,000 iterations (it does not change within the same frame). The fraction is in millisecond steps (`0.728`).

## Example
```verse
# Turn the time into integer seconds (<decides> because it can fail)
NowSeconds()<reads><decides>:int = Floor[GetSecondsSinceEpoch()]
```
