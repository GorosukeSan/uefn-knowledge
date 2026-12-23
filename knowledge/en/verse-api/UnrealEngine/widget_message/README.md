# widget_message

> Summary: Parameters for `event`s signalled by a `widget`.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Parameters for `event`s signalled by a `widget`.
widget_message<native><public> := struct:
    # The `player` that triggered the `event`.
    Player<native><public>:player

    # The `widget` that triggered the `event`.
    Source<native><public>:widget
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Player` | `Player<native><public>:player` | The `player` that triggered the `event`. |
| `Source` | `Source<native><public>:widget` | The `widget` that triggered the `event`. |

## Specification (declarations)
- `widget_message<native><public> := struct`. There are only two fields: `Player:player` (the player who caused the event) and `Source:widget` (the widget that caused it).
- With `Player`, even when everyone is shown the same UI, you can handle only the one who pressed (keep per-player state in a map of `[player]...`).
