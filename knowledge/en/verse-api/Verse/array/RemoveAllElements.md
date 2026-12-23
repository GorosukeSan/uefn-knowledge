# array.RemoveAllElements

> Summary: Makes an `array` by removing all elements that equal `ElementToRemove` from `Input`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
# Makes an `array` by removing all elements that equal `ElementToRemove` from `Input`.
(Input:[]t where t:subtype(comparable)).RemoveAllElements<public>(ElementToRemove:t)<computes>:[]t = external {}
```

## Properties (from the declaration)
- `<computes>`: pure computation
- Extension function: call `X.RemoveAllElements(...)` on a value of `array`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `RemoveAllElements(20) / (99)` → `20=[10,30] 99=[10,20,30,20]`

## Example
```verse
using { /Verse.org/Verse }

Without(A:[]string, S:string)<computes>:[]string = A.RemoveAllElements(S)
```
