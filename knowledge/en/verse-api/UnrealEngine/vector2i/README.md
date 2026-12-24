# vector2i

> Summary: A pair of whole numbers, `X` and `Y`. Use it where fractions would make no sense, such as cells on a grid.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary/UI`

## How to use it
This moves a piece on a board by one cell. A move off the board fails.

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/Temporary/UI }

BoardSize:int = 8

Step(Cell:vector2i, Direction:vector2i)<transacts><decides>:vector2i =
    Next := Cell + Direction
    0 <= Next.X
    Next.X < BoardSize
    0 <= Next.Y
    Next.Y < BoardSize
    Next
```

You can add, subtract and multiply by a whole number.

## Behavior and notes
It cannot be divided or multiplied by a fraction. Convert it to a [vector2](../vector2/README.md) with `ToVector2` first. Screen positions with fractions also use `vector2`.

`ToVector2i[]`, the conversion back from `vector2`, truncates toward 0. Since -0.9 also becomes 0 (v44.00), round each component with `Floor` first when you turn negative positions into cells.

`Equals[A, B]` tells you whether two cells are the same. The value can go into save data as it is.

## Declaration
```verse
# 2-dimensional vector with `int` components.
(/UnrealEngine.com/Temporary/UI:)vector2i<native><public> := struct<concrete><computes><persistable><predicts>:
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `X` | `int` | Horizontal value |
| `Y` | `int` | Vertical value |

## Functions
| Function | Description |
| --- | --- |
| [ToVector2](../UI/README.md) | Converts to a `vector2` |
| [ToVector2i](../UI/README.md) | Makes one from a `vector2`. Can fail |
| [Equals](../UI/README.md) | Succeeds when the two are equal |
| [DotProduct](../UI/README.md) | Returns the dot product as an `int` |

## Related
- [vector2](../vector2/README.md)
