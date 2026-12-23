# timeline_element_point.SetTime

> Summary: Sets this point's time.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Timeline`

## Declaration
```verse
# Sets this point's time.
SetTime<native><public>(NewTime:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetTime(2.5) / SetTime(-1.0) on the Time of fort_ability_timeline_element_point{}` → `default=0.000000 set2.5=2.500000 setNeg=-1.000000`
- Partially verified (v44.00, in the editor): `A different construction: do not use SetTime, and put in a negative value through initialization (Time := -2, -4 in another derived class)` → `archetype Time -2=-2.000000 | damage_point archetype Time -4=-4.000000`
- Partially verified (v44.00, in the editor): `Another derived class and extreme values: SetTime(-1) / -Inf / NaN on fort_ability_damage_point` → `damage_point -1=-1.000000 -Inf=-Inf NaN=NaN`

## Specification
- UEFN editor record: `SetTime(2.5)` → 2.5, `SetTime(-1.0)` → -1.
- UEFN editor record: `SetTime(-1)` → -1, `-Inf` → -Inf, `NaN` → NaN. None is rejected and the values go in as is.
- UEFN editor record: `Time := -2` can be set by archetype initialization even without using `SetTime`.

## Notes
- A negative value is also set as is by SetTime(-1.0).

## Example
```verse
using { /Verse.org/Timeline }

MoveTo(P:timeline_element_point, T:float):void =
    P.SetTime(T)
```
