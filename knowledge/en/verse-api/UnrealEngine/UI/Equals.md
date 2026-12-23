# UI.Equals

> Summary: Makes a `vector2i` that is component-wise equal to `V1` and `V2`. Fails if any component of `V1` does not equal the corresponding component of `V2`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2i` that is component-wise equal to `V1` and `V2`.
# Fails if any component of `V1` does not equal the corresponding component of `V2`.
(/UnrealEngine.com/Temporary/UI:)Equals<public>(V1:(/UnrealEngine.com/Temporary/UI:)vector2i, V2:(/UnrealEngine.com/Temporary/UI:)vector2i)<computes><decides><predicts>:(/UnrealEngine.com/Temporary/UI:)vector2i = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<computes>`: pure computation
- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `(1,2)=(1,2) / (1,2)=(2,1)` → `same=(X=1,Y=2) diff=fail`

## Example
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Simulation }

SameCell(A:vector2i, B:vector2i)<computes>:logic =
    if (Equals[A, B]):
        true
    else:
        false
```
