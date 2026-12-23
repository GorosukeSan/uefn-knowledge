# array.Last

> Summary: Returns the last element in `Input` if one exists. Fails if `Input.Length = 0`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Returns the last element in `Input` if one exists.
# Fails if `Input.Length = 0`.
(Input:[]t where t:type).Last<public>()<computes><decides>:t = external {}

@available {MinUploadedAtFNVersion := 4300}
# Returns the element at the position `OffsetFromLast` before the last element of `Input`.
# Fails if Input.Length <= OffsetFromLast, or if OffsetFromLast is negative.
(Input:[]t where t:type).Last<public>(OffsetFromLast:int)<computes><decides>:t = external {}
```

- Overloads: 2

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<computes>`: pure computation
- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)
- Extension function: call `X.Last(...)` on a value of `array`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Last[] / Last[1] / Last[4] / Last[] of an empty array` → `last=20 off1=30 off4=fail empty=fail`

## Example
```verse
using { /Verse.org/Verse }

LastOr(A:[]int, Default:int)<computes>:int =
    if (L := A.Last[]) then L else Default
```
