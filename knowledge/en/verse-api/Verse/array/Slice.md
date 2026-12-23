# array.Slice

> Summary: Makes an `array` containing `Input`'s elements from `StartIndex` to `StopIndex-1`. Fails unless `0 <= StartIndex <= StopIndex <= Input.Length`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
# Makes an `array` containing `Input`'s elements from `StartIndex` to `StopIndex-1`.
# Fails unless `0 <= StartIndex <= StopIndex <= Input.Length`.
(Input:[]t where t:type).Slice<public>(StartIndex:int, StopIndex:int)<computes><decides>:[]t = external {}

# Makes an `array` containing `Input`'s elements from `StartIndex` to `Input.Length-1`.
# Succeeds if `0 <= StartIndex <= Input.Length`.
(Input:[]t where t:type).Slice<public>(StartIndex:int)<computes><decides>:[]t = external {}
```

- Overloads: 2

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<computes>`: pure computation
- Extension function: call `X.Slice(...)` on a value of `array`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `array{10, 20, 30, 20}.Slice[1, 3] and .Slice[2]` → `[20,30] [30,20]`
- Partially verified (v44.00, in the editor): `Boundaries: Slice[2,2] / Slice[4] / Slice[1,5] / Slice[3,1]` → `empty=[] end=[] over=fail reversed=fail`

## Example
```verse
using { /Verse.org/Verse }

# 先頭から最大 N 個（N が長すぎても失敗させない）
TakeFirst(A:[]int, N:int)<decides><computes>:[]int = A.Slice[0, Min(N, A.Length)]
```
