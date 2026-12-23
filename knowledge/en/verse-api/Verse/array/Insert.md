# array.Insert

> Summary: Makes an `array` by inserting `ElementsToInsert` into `Input` such that the first element of `ElementsToInsert` is at `InsertionIndex`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
# Makes an `array` by inserting `ElementsToInsert` into `Input` such that the first element of `ElementsToInsert` is at `InsertionIndex`.
(Input:[]t where t:type).Insert<public>(InsertionIndex:int, ElementsToInsert:[]t)<computes><decides>:[]t = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<computes>`: pure computation
- Extension function: call `X.Insert(...)` on a value of `array`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Insert[1, {7,8}] / Insert[4, {9}] / Insert[5, {9}]` → `mid=[10,7,8,20,30,20] end=[10,20,30,20,9] over=fail`

## Example
```verse
using { /Verse.org/Verse }

# 先頭に 1 つ足す
Prepend(A:[]int, X:int)<computes>:[]int =
    if (R := A.Insert[0, array{X}]) then R else A
```
