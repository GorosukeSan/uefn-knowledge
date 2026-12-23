# Verse.Concatenate

> Summary: Makes a flattened `array` by concatenating the elements of `Arrays`.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
# Makes a flattened `array` by concatenating the elements of `Arrays`.
Concatenate<public>(Arrays:[][]t where t:type)<computes>:[]t = external {}
```

## Properties (from the declaration)
- `<computes>`: pure computation

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Concatenate({{1},{},{2,3}})` → `[1,2,3]`
- Verified (v44.00, in the editor; agrees with joining with +): `Compare Join, Concatenate with joining by +. ToDiagnostic and string interpolation` → `join=1 joinLen=5 concat=1 one=1 empty=0`

## Example
```verse
# 配列の各要素から複数の値を作って平らにする
Doubled(A:[]int)<computes>:[]int = Concatenate(for (X : A) { array{X, X * 10} })
```
