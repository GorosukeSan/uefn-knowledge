# elimination_result
> Summary: Who eliminated whom, as delivered by `EliminatedEvent` of a `fort_character`.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Game`

## When to use it
When a player falls or is eliminated by the storm, `EliminatingCharacter` is `false`. Always check it before giving a reward.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Game }
using { /Verse.org/Simulation }

elimination_score := class:
    var Points:[agent]int = map{}

    # Cancel the result when you no longer need it
    Watch(Character:fort_character):cancelable =
        Character.EliminatedEvent().Subscribe(OnEliminated)

    OnEliminated(Result:elimination_result):void =
        if:
            Winner := Result.EliminatingCharacter?
            Winner <> Result.EliminatedCharacter
            WinnerAgent := Winner.GetAgent[]
            Current := Points[WinnerAgent] or 0
            set Points[WinnerAgent] = Current + 1
```

`Winner <> Result.EliminatedCharacter` prevents points for eliminating yourself, for example with your own explosion. NPCs fill in a character too, so add `player[WinnerAgent]` if only people should receive it.

## Declaration
```verse
# Result data for `fort_character` elimination events.
elimination_result<native><public> := struct<epic_internal>:
    # The `fort_character` eliminated from the match by `EliminatingCharacter`.
    EliminatedCharacter<native><public>:fort_character

    # `fort_character` that eliminated `EliminatedCharacter` from the match. `EliminatingCharacter` will be false when `EliminatedCharacter` was eliminated through non-character actions, such as environmental damage.
    EliminatingCharacter<native><public>:?fort_character
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `EliminatedCharacter` | `fort_character` | The character that was eliminated. |
| `EliminatingCharacter` | `?fort_character` | The character that did it. `false` for environmental causes. |

## Related
- [Counting an elimination streak](../../../uefn/06_Samples/EliminationStreak.md)
- [fort_character](../fort_character/README.md)
