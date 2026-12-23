# widget

> Summary: Base class for all UI elements drawn on the `player`'s screen.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Base class for all UI elements drawn on the `player`'s screen.
widget<native><public> := class<abstract><unique><epic_internal>:
    # Shows or hides the `widget` without removing itself from the containing `player_ui`.
    # See `widget_visibility` for details.
    SetVisibility<native><public>(InVisibility:widget_visibility):void

    # Returns the current `widget_visibility` state.
    GetVisibility<native><public>():widget_visibility

    # Enables or disables whether the `player` can interact with this `widget`.
    SetEnabled<native><public>(InIsEnabled:logic):void

    # `true` if this `widget` can be modified interactively by the player.
    IsEnabled<native><public>():logic

    # Returns the `widget`'s parent `widget`.
    # Fails if no parent exists, such as if this `widget` is not in the `player_ui` or is itself the root `widget`.
    GetParentWidget<native><public>()<transacts><decides>:widget

    # Returns the `widget` that added this `widget` to the `player_ui`. The root `widget` will return itself.
    # Fails if this `widget` is not in the `player_ui`.
    GetRootWidget<native><public>()<transacts><decides>:widget
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [SetVisibility](SetVisibility.md) | Shows or hides the `widget` without removing itself from the containing `player_ui`. See `widget_visibility` for details |
| [GetVisibility](GetVisibility.md) | Returns the current `widget_visibility` state. |
| [SetEnabled](SetEnabled.md) | Enables or disables whether the `player` can interact with this `widget`. |
| [IsEnabled](IsEnabled.md) | `true` if this `widget` can be modified interactively by the player. |
| [GetParentWidget](GetParentWidget.md) | Returns the `widget`'s parent `widget`. Fails if no parent exists, such as if this `widget` is not in the `player_ui` or |
| [GetRootWidget](GetRootWidget.md) | Returns the `widget` that added this `widget` to the `player_ui`. The root `widget` will return itself. Fails if this `w |

## Specification (declarations)
- `canvas` `overlay` `stack_box` `button` are `<final>`. `class(button){}` and `class(canvas){}` give V3569 (a final class cannot be inherited). `texture_block` `material_block` have no `<final>`, but `widget` itself cannot be inherited, so although you can make your own subclass, its use of showing it on screen as a widget has not been checked in the editor.
- To show it on screen, pass it to `AddWidget` of the `player_ui` obtained with `GetPlayerUI[Player]`. Before `widget` is added to the screen, both `GetParentWidget` and `GetRootWidget` fail (in the editor; see the records on each page).

## Notes
- Because of `<epic_internal>`, it cannot be inherited directly from user code.
