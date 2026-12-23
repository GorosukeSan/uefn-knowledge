# array.ReplaceAllElements

> Summary: Makes an `array` by replacing all elements that equal `ElementToReplace` with `ElementToReplaceWith` in `Input`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
# Makes an `array` by replacing all elements that equal `ElementToReplace` with `ElementToReplaceWith` in `Input`.
(Input:[]t where t:subtype(comparable)).ReplaceAllElements<public>(ElementToReplace:t, ElementToReplaceWith:t)<computes>:[]t = external {}
```

## Properties (from the declaration)
- `<computes>`: pure computation
- Extension function: call `X.ReplaceAllElements(...)` on a value of `array`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `ReplaceAllElements(20, 1)` → `[10,1,30,1]`

## Example
```verse
using { /Verse.org/Verse }

Normalize(A:[]string)<computes>:[]string = A.ReplaceAllElements("none", "")
```
