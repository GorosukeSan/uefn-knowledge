# modifier

> Summary: Implemented by classes to provide a method for modification evaluation.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Verse`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4100}
# Implemented by classes to provide a method for modification evaluation.
modifier<native><public>(t:type) := interface<computes>:
    (/Verse.org/Verse/modifier:)Verse_modifier_Variance<private>(:t):tuple(t) = external {}

    Evaluate<native_callable><public>(InValue:t)<reads>:t
```

- `@available {MinUploadedAtFNVersion := 4100}` (usable in projects uploaded with v41.00 or later)

## Functions
| Function | Description (digest) |
| --- | --- |
| [Verse_modifier_Variance](Verse_modifier_Variance.md) |  |
| [Evaluate](Evaluate.md) |  |

## Specification
- In the UEFN editor, `Evaluate(5)` of the addition and multiplication implementing `modifier(int)` were 6 and 10.

## Notes
- Experimental (`@experimental`) feature.
