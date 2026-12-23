# array.RemoveFirstElement

> Summary: Makes an `array` by removing the element at the lowest index that equals `ElementToRemove` from `Input`. Fails if `Input` did not contain any instances of `ElementToRemove`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
# Makes an `array` by removing the element at the lowest index that equals `ElementToRemove` from `Input`.
# Fails if `Input` did not contain any instances of `ElementToRemove`.
(Input:[]t where t:subtype(comparable)).RemoveFirstElement<public>(ElementToRemove:t)<computes><decides>:[]t = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<computes>`: pure computation
- Extension function: call `X.RemoveFirstElement(...)` on a value of `array`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `RemoveFirstElement[20] / [99]` → `20=[10,30,20] 99=fail`

## Specification
- The effect is `<computes><decides>`.

## Example
```verse
using { /Verse.org/Verse }

# あれば最初の 1 つを消し、無ければそのまま返す
RemoveOnce(A:[]int, X:int)<computes>:[]int =
    if (R := A.RemoveFirstElement[X]) then R else A
```
