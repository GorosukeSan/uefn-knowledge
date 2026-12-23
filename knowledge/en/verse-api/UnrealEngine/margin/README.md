# margin

> Summary: Specifies the gap outside each edge separating a `widget` from its neighbors. Distance is measured in units where `1.0` unit is the width of a pixel at 1080p resolution.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Specifies the gap outside each edge separating a `widget` from its neighbors.
# Distance is measured in units where `1.0` unit is the width of a pixel at 1080p resolution.
margin<native><public> := struct<concrete><computes>:
    # The left edge spacing.
    Left<native><public>:float = external {}

    # The top edge spacing.
    Top<native><public>:float = external {}

    # The right edge spacing.
    Right<native><public>:float = external {}

    # The bottom edge spacing.
    Bottom<native><public>:float = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Left` | `Left<native><public>:float = external {}` | The left edge spacing. |
| `Top` | `Top<native><public>:float = external {}` | The top edge spacing. |
| `Right` | `Right<native><public>:float = external {}` | The right edge spacing. |
| `Bottom` | `Bottom<native><public>:float = external {}` | The bottom edge spacing. |

## Specification (declarations)
- Passing `?Size` to `MakeCanvasSlot` makes `Offsets` into `(Position.X, Position.Y, Size.X, Size.Y)` (in the editor: offsets=(L=100,T=50,R=200,B=40)). Right and Bottom hold the width and height, not the coordinates of the right and bottom edges.
- The 4 of `margin` are `float`, so NaN and Inf also fit as types. How they are handled in the editor is not verified.
