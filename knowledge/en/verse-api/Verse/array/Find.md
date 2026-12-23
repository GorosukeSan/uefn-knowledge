# array.Find

> Summary: Returns the first index whose element in `Input` equals `ElementToFind`. Fails if ElementToFind does not exist in the array.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
# Returns the first index whose element in `Input` equals `ElementToFind`.
# Fails if ElementToFind does not exist in the array.
(Input:[]t where t:subtype(comparable)).Find<public>(ElementToFind:t)<computes><decides>:int = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<computes>`: pure computation
- Extension function: call `X.Find(...)` on a value of `array`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Find[20] / Find[99]` → `20=1 99=fail`

## Example
```verse
using { /Verse.org/Verse }

Contains(A:[]string, S:string)<computes>:logic =
    if (A.Find[S]) then true else false
```
