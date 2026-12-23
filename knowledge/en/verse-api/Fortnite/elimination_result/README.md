# elimination_result

> Summary: Result data for `fort_character` elimination events.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Game`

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
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `EliminatedCharacter` | `EliminatedCharacter<native><public>:fort_character` | The `fort_character` eliminated from the match by `EliminatingCharacter`. |
| `EliminatingCharacter` | `EliminatingCharacter<native><public>:?fort_character` | `fort_character` that eliminated `EliminatedCharacter` from the match. `EliminatingCharacter` will be false when `EliminatedCharacter` was eliminated through no |

## Notes
- Because of `epic_internal`, user code cannot inherit from or create it.
