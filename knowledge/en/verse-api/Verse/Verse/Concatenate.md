# Verse.Concatenate

> Summary: Makes a flattened `array` by concatenating the elements of `Arrays`.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## Declaration
```verse
# Makes a flattened `array` by concatenating the elements of `Arrays`.
Concatenate<public>(Arrays:[][]t where t:type)<computes>:[]t = external {}
```

## Properties (from the declaration)
- `<computes>`: pure computation

## Behavior in the editor
- v44.00: `Concatenate({{1},{},{2,3}})` → `[1,2,3]`
- v44.00: `Compare Join, Concatenate with joining by +. ToDiagnostic and string interpolation` → `join=1 joinLen=5 concat=1 one=1 empty=0`

## Example
```verse
# Make several values from each array element and flatten them
Doubled(A:[]int)<computes>:[]int = Concatenate(for (X : A) { array{X, X * 10} })
```
