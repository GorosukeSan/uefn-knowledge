# UI.DistanceSquared

> Summary: Returns the squared Euclidean distance between `V1` and `V2`.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# Returns the squared Euclidean distance between `V1` and `V2`.
(/UnrealEngine.com/Temporary/UI:)DistanceSquared<public>(V1:(/UnrealEngine.com/Temporary/UI:)vector2, V2:(/UnrealEngine.com/Temporary/UI:)vector2)<reads>:float = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)

## Behavior in the editor
- v44.00: `Origin and (3,4)` → `25.000000`
- v44.00: `Compare the vector2 functions and operators with hand calculation` → `distance=1 distance2=1 dot=1 add=11 sub=11 mul=11 div=11 neg=11 lerp=11 reflect=11 toString={x=3.000000,y=-4.000000}`

## Example
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Simulation }

IsNear(A:vector2, B:vector2)<reads>:logic =
    # Check whether it is within distance 10 while avoiding a square root
    if (DistanceSquared(A, B) <= 100.0):
        true
    else:
        false
```
