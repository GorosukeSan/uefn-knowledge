# array.ReplaceElement

> Summary: Makes an `array` by replacing the element at `IndexToReplace` with `ElementToReplaceWith` in `Input`. Succeeds if `0 <= IndexToReplace <= Input.Length-1`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
# Makes an `array` by replacing the element at `IndexToReplace` with `ElementToReplaceWith` in `Input`.
# Succeeds if `0 <= IndexToReplace <= Input.Length-1`.
(Input:[]t where t:type).ReplaceElement<public>(IndexToReplace:int, ElementToReplaceWith:t)<computes><decides>:[]t = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<computes>`: pure computation
- Extension function: call `X.ReplaceElement(...)` on a value of `array`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `ReplaceElement[0, 5] / [9, 5]` → `i0=[5,20,30,20] i9=fail`

## Example
```verse
using { /Verse.org/Verse }

SetFirst(A:[]int, X:int)<computes><decides>:[]int = A.ReplaceElement[0, X]
```
