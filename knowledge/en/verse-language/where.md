# where

> Summary: `where` declares type parameters and their constraints, written after the parameters as in `F(X:t where t:subtype(comparable))`; types are inferred from the arguments.
> Applies to: UEFN v44.10 | Confidence: Standalone-verified

## Syntax
```verse
# fragment
F(A:t, B:t where t:type):t
G(A:t, B:u where t:type, u:type):t
```

## Rules
| Code | Result |
|---|---|
| A type parameter that appears only in the return type | V3503 |
| `F(where t:type)` with no parameters | V3100 |
| `X:t` without `where` | V3506 |
| Two constraints on one type parameter | V3588 |
| Calling a `t:subtype(comparable)` function with a non-comparable type | V3509 |
| `list(t:type where t:subtype(comparable)) := class` | V3588 (write `list(t:subtype(comparable))`) |
| A condition on a parameter value, `where X > 0` | V3624 (use a constrained [type](type.md)) |

- Several type parameters are allowed (`where t:type, u:type`).
- `t:subtype(comparable)` enables `=`.
- A function taking `concrete_subtype(t)` and returning `T{}` cannot be written in UEFN (V3545 in a build; the type checker lets it through).
- A function receiving a class with constrained type parameters needs the same constraint in its `where` (a looser one is V3509).
- Use it for helpers independent of the element type, or to return the same type that was passed.

## Observed behaviour
- A generic function and class behave the same in a UEFN live session (v44.10) (Verified).

## Samples
(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

# Works for any element type and keeps it in the result
FirstOf(A:[]t where t:type)<decides><transacts>:t =
    A[0]

# Comparison needs the comparable constraint
CountOf(A:[]t, V:t where t:subtype(comparable))<transacts>:int =
    Found := for (X : A, X = V):
        X
    Found.Length
```

## Related
- [type](type.md) / [subtype](subtype.md) / [comparable](comparable.md)
- [Class and type design](../uefn/01_VerseLanguage/ClassAndTypeDesign.md)
