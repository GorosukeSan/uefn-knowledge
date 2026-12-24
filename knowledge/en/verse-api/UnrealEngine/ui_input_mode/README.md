# ui_input_mode

> Summary: Chooses whether a widget on the screen takes the player's input. Pass it to `InputMode` of [player_ui_slot](../player_ui_slot/README.md).
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary/UI`

| Value | While shown | Screens |
| --- | --- | --- |
| `None` | The character moves as usual. Buttons cannot be pressed | Score, time left, notices |
| `All` | The widget takes all input. The character cannot move | Menus, shops, dialogue choices |

With `All`, events of actions such as `Jump` and `Crouch` do not arrive either. To control the screen with keys such as E or Esc, turn on `MenuNavigationMapping` and listen for `NextTab` or `Back` ([AddInputMapping](../../Verse/player_input/AddInputMapping.md)).

In the v44.10 digest, `player_ui` has no function that switches the value of a widget already shown. To turn a display into a screen that takes input, remove it and add it again with a different setting.

## Declaration
```verse
# `widget` input consumption mode.
ui_input_mode<native><public> := enum:
    # `widget` does not consume any input.
    None
    # `widget` consumes all inputs
    All
```

## Related
- [player_ui_slot](../player_ui_slot/README.md)
- [Input while a menu is open](../../../uefn/03_UI_Presentation/MenuInputMapping.md)
