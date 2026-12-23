# UI.IsAlmostEqual

> Summary: Succeeds when each component of `V1` and `V2` are within `AbsoluteTolerance` of each other.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# Succeeds when each component of `V1` and `V2` are within `AbsoluteTolerance` of each other.
(/UnrealEngine.com/Temporary/UI:)IsAlmostEqual<public>(V1:(/UnrealEngine.com/Temporary/UI:)vector2, V2:(/UnrealEngine.com/Temporary/UI:)vector2, AbsoluteTolerance:float)<computes><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<computes>`: pure computation
- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Differences of 0.05 / 0.2 / 0.5 with tolerances of 0.1 / 0.1 / 0.5` → `in=ok out=fail edge=ok`

## Example
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Simulation }

Close(A:vector2, B:vector2)<computes>:logic =
    if (IsAlmostEqual[A, B, 0.01]):
        true
    else:
        false
```
