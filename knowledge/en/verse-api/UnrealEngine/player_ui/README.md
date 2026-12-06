# player_ui

> Summary: The main interface for adding and removing `widget`s to a player's UI.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# The main interface for adding and removing `widget`s to a player's UI.
player_ui<native><public> := class<final><epic_internal>:
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [AddWidget](AddWidget.md) | Adds `Widget` to this `player_ui` using default `player_ui_slot` configuration options. |
| [RemoveWidget](RemoveWidget.md) | Removes `Widget` from this `player_ui`. |
| [SetFocus](SetFocus.md) | Sets the user's focus on this `Widget`. The target `Widget`must be focusable, otherwise this has no effect. If `SetFocus |

## Notes
- Cannot be used directly from user code because of `<epic_internal>`.
