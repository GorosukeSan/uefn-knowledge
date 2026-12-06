# margin

> Summary: Specifies the gap outside each edge separating a `widget` from its neighbors. Distance is measured in units where `1.0` unit is the width of a pixel at 1080p resolution.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/UnrealEngine.com/Temporary/UI`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Specifies the gap outside each edge separating a `widget` from its neighbors.
# Distance is measured in units where `1.0` unit is the width of a pixel at 1080p resolution.
margin<native><public> := struct<concrete><computes>:
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Left` | `Left<native><public>:float = external {}` | The left edge spacing. |
| `Top` | `Top<native><public>:float = external {}` | The top edge spacing. |
| `Right` | `Right<native><public>:float = external {}` | The right edge spacing. |
| `Bottom` | `Bottom<native><public>:float = external {}` | The bottom edge spacing. |
