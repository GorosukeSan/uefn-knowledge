# Verse.Join

> Summary: Makes a `message` by concatenating `Separator` between the elements of `Messages`.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4100}
# Makes a `message` by concatenating `Separator` between the elements of `Messages`.
Join<native><public>(Messages:[]message, Separator:message)<transacts>:message

# Makes a `string` by concatenating `Separator` between the elements of `Strings`.
Join<native><public>(Strings:[]string, Separator:string)<computes><predicts>:string
```

- Overloads: 2

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `@available {MinUploadedAtFNVersion := 4100}` (usable in projects uploaded with v41.00 or later)
- `<computes>`: pure computation

## Behavior in the editor
- v44.00: `Join({"a","b","c"}, ", ") / empty / one element` → `a, b, c||x`
- v44.00: `Compare Join, Concatenate with joining by +. ToDiagnostic and string interpolation` → `join=1 joinLen=5 concat=1 one=1 empty=0`

## Example
```verse
Csv(A:[]int)<computes>:string = Join(for (X : A) { ToString(X) }, ",")
```
