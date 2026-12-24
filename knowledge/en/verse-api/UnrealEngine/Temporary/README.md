# Temporary (module)

> Summary: The module that holds `SortBy` for sorting arrays. The UI types and the older coordinate types sit in modules under it.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary`

## How to use it
Give `SortBy` an array and a function that succeeds when the left one should come first. This sorts by score, highest first.

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/Temporary }
using { /Verse.org/Simulation }

score_row := struct:
    Player:player
    Score:int

IsHigher(Left:score_row, Right:score_row)<computes><decides>:void =
    Left.Score > Right.Score

Ranking(Rows:[]score_row):[]score_row =
    SortBy(Rows, IsHigher)
```

The original array is unchanged; you get a new sorted one. Flip the comparison to `<` for lowest first.

## Behavior and notes
### Order of equal items
Two items for which the function fails both ways keep their original order. To decide ties as well, use `or` to add "the scores are equal and the left one wins on a second value". With a `Deaths:int` field added to `score_row`, this puts the player with fewer deaths first.

```verse
Left.Score > Right.Score or (Left.Score = Right.Score and Left.Deaths < Right.Deaths)
```

Without `Left.Score = Right.Score`, someone with a lower score can end up in front.

### What the comparison may use
The function is `<computes>`, so it cannot read a `var`. Put the values it needs into a struct first, like `score_row` above.

### Modules under it
| Module | Contents |
| --- | --- |
| [UI](../UI/README.md) | Widgets for the screen |
| [SpatialMath](../SpatialMath/README.md) | The older coordinate types. Use `/Verse.org/SpatialMath` in new code |
| `Diagnostics` | Logging and [debug drawing](../debug_draw/README.md) |
| `Curves` | [editable_curve](../editable_curve/README.md) |

## Functions
| Function | Description |
| --- | --- |
| `SortBy` | Returns a new, sorted array |

## Related
- [Show a leaderboard ordered by score](../../../uefn/06_Samples/LeaderboardSort.md)
