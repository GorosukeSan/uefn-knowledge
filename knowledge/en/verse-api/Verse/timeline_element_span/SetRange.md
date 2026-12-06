# timeline_element_span.SetRange

> Summary: Called to modify the timeline's range by assigning its begin and end times.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Timeline`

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

## Notes
- SetRange(5,2) in reverse order (BeginTime > EndTime) also does not fail and is set as is.
