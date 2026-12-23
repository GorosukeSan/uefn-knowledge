# Verse.operator'+'

> Summary: Returns a new set that is the union of all elements in `InSetL` set and `InSetR`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
@experimental
# Returns a new set that is the union of all elements in `InSetL` set and `InSetR`.
operator'+'<native><public>((InSetL:classifiable_subset(t), InSetR:classifiable_subset(t)) where t:type)<transacts>:classifiable_subset(t)

# Concatenates two diagnostic messages.
operator'+'<public>(Lhs:diagnostic, Rhs:diagnostic)<computes>:diagnostic = external {}

# Concatenates a diagnostic message with a normal string, yielding a diagnostic message.
operator'+'<public>(Lhs:diagnostic, Rhs:string)<computes>:diagnostic = external {}

# Concatenates a normal string with a diagnostic message, yielding a diagnostic message.
operator'+'<public>(Lhs:string, Rhs:diagnostic)<computes>:diagnostic = external {}
```

- Overloads: 4

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `@experimental`: experimental feature. Cannot be used on published islands
- `<computes>`: pure computation

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Contains of {a} + {b}` → `a=ok b=ok`

## Specification
### Numeric `+` (built-ins not listed in the digest)
- The float `+` stays IEEE-754. It becomes Inf on overflow (not a runtime error), and `Inf + (-Inf)` is NaN.

## Notes
- The part written about numeric `+` is about the built-in numeric operators, and is separate from the declaration in the digest above (classifiable_subset, diagnostic).

## Example
```verse
using { /Verse.org/Simulation }

UnionSize()<transacts>:void =
    A := MakeClassifiableSubset(array{1, 2})
    B := MakeClassifiableSubset(array{2, 3})
    # 2 つの集合を合わせる
    Merged := A + B
```
