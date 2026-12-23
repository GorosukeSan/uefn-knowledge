# array.Remove

> Summary: Makes an `array` by removing `Input`'s elements from `StartIndex` to `StopIndex-1`. Succeeds if `0 <= StartIndex <= StopIndex <= Input.Length`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
# Makes an `array` by removing `Input`'s elements from `StartIndex` to `StopIndex-1`.
# Succeeds if `0 <= StartIndex <= StopIndex <= Input.Length`.
(Input:[]t where t:type).Remove<public>(StartIndex:int, StopIndex:int)<computes><decides>:[]t = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<computes>`: pure computation
- Extension function: call `X.Remove(...)` on a value of `array`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Remove[1, 3] / Remove[2, 9]` → `1-3=[10,20] 2-9=fail`

## Example
```verse
using { /Verse.org/Verse }

# 先頭の N 個を捨てる
DropFirst(A:[]int, N:int)<decides><computes>:[]int = A.Remove[0, N]
```
