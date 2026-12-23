# player_ui

> Summary: The main interface for adding and removing `widget`s to a player's UI.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# The main interface for adding and removing `widget`s to a player's UI.
player_ui<native><public> := class<final><epic_internal>:
    # Adds `Widget` to this `player_ui` using default `player_ui_slot` configuration options.
    AddWidget<native><public>(Widget:widget):void

    # Adds `Widget` to this `player_ui` using `Slot` for configuration options.
    AddWidget<native><public>(Widget:widget, Slot:player_ui_slot):void

    # Removes `Widget` from this `player_ui`.
    RemoveWidget<native><public>(Widget:widget):void

    # Sets the user's focus on this `Widget`. The target `Widget`must be focusable, otherwise this has no effect.
    # If `SetFocus` is called before `AddWidget`, the `widget` will be focused after `AddWidget` is called,
    # unless a SetFocus is called on a different `widget` by the time `AddWidget` is called.
    SetFocus<native><public>(Widget:widget):void
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [AddWidget](AddWidget.md) | Adds `Widget` to this `player_ui` using default `player_ui_slot` configuration options. |
| [RemoveWidget](RemoveWidget.md) | Removes `Widget` from this `player_ui`. |
| [SetFocus](SetFocus.md) | Sets the user's focus on this `Widget`. The target `Widget`must be focusable, otherwise this has no effect. If `SetFocus |

## Specification (declarations)
- A widget added with `AddWidget` stays on screen only while the player is participating. It is recommended to always call `RemoveWidget`, the counterpart of `AddWidget`, in places such as `defer`.

## Notes
- Cannot be used directly from user code because of `<epic_internal>`.
