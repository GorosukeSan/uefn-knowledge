# timeline_element_span.SetRange

> Summary: Called to modify the timeline's range by assigning its begin and end times.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Timeline`

## Declaration
```verse
# Called to modify the timeline's range by assigning its begin and end times.
SetRange<native><public>(NewBeginTime:float, NewEndTime:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Defaults of fort_ability_timeline_element_span{} and SetRange(1,3) / SetRange(5,2) (reversed)` → `default=(0.000000,Inf) set(1,3)=(1.000000,3.000000) set(5,2)=(5.000000,2.000000)`
- Partially verified (v44.00, in the editor): `Another way to build: do not use SetRange, and put reversed order and negative values through initialization (BeginTime := 5, EndTime := 2 and 7, -3)` → `archetype(5,2)=(5.000000,2.000000) | archetype(7,-3)=(7.000000,-3.000000)`
- Partially verified (v44.00, in the editor): `Boundary inputs and another derived class: the same value (3,3), negative reversed, Inf and -Inf, reversed in another derived class fort_ability_attribute_modifier_span` → `equal=(3.000000,3.000000) negativeReversed=(-3.000000,-5.000000) InfReversed=(Inf,-Inf) | other subclass (attribute_modifier_span) SetRange(5,2)=(5.000000,2.000000)`

## Specification
- UEFN editor record: `SetRange(1, 3)` → `(1, 3)`, then `SetRange(5, 2)` (reverse order) → `(5, 2)`. Putting in reverse order does not fail, and the values are not swapped.
- UEFN editor record: equal values `(3, 3)`, negative reverse order `(-3, -5)` and `(Inf, -Inf)` are also kept as is. On another derived class (the attribute-change interval), `SetRange(5, 2)` is `(5, 2)` too.
- Gives the same result as values put in at initialization (UEFN editor record: `(5, 2)` / `(7, -3)` in the archetype). They go in even without going through `SetRange`.

## Notes
- SetRange(5,2) in reverse order (BeginTime > EndTime) also does not fail and is set as is.

## Example
```verse
using { /Verse.org/Timeline }

Reset(S:timeline_element_span):void =
    S.SetRange(0.0, 2.0)
```
