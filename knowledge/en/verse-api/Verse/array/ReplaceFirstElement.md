# array.ReplaceFirstElement

> Summary: Makes an `array` by replacing the element at the lowest index that equals `ElementToReplace` with `ElementToReplaceWith` in `Input`. Fails if `Input` did not contain any instances of `ElementToReplace`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
# Makes an `array` by replacing the element at the lowest index that equals `ElementToReplace` with `ElementToReplaceWith` in `Input`.
# Fails if `Input` did not contain any instances of `ElementToReplace`.
(Input:[]t where t:subtype(comparable)).ReplaceFirstElement<public>(ElementToReplace:t, ElementToReplaceWith:t)<computes><decides>:[]t = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<computes>`: pure computation
- Extension function: call `X.ReplaceFirstElement(...)` on a value of `array`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `ReplaceFirstElement[20, 1] / [99, 1]` → `20=[10,1,30,20] 99=fail`

## Specification
- The effect is `<computes><decides>`.

## Example
```verse
using { /Verse.org/Verse }

SwapName(A:[]string, Old:string, New:string)<computes>:[]string =
    if (R := A.ReplaceFirstElement[Old, New]) then R else A
```
