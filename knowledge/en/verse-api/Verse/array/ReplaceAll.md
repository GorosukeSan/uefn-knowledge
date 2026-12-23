# array.ReplaceAll

> Summary: Makes an `array` by replacing all ranges of elements that equal `ElementsToReplace` with `Replacement` in `Input`. When there are multiple overlapping instances of `ElementsToReplace` in `Input`, only the position with the lowest index is replaced.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
# Makes an `array` by replacing all ranges of elements that equal `ElementsToReplace` with `Replacement` in `Input`.
# When there are multiple overlapping instances of `ElementsToReplace` in `Input`, only the position with the lowest index is replaced.
(Input:[]t where t:subtype(comparable)).ReplaceAll<public>(ElementsToReplace:[]t, Replacement:[]t)<transacts>:[]t = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.ReplaceAll(...)` on a value of `array`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `{1,2,3,1,2}.ReplaceAll({1,2}, {9}), and replacing with an empty sequence` → `[9,3,9] empty=[1,2]`

## Example
```verse
using { /Verse.org/Verse }

CollapsePairs(A:[]int)<transacts>:[]int = A.ReplaceAll(array{1, 1}, array{1})
```
