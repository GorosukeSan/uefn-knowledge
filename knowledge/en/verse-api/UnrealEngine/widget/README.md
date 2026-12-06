# widget

> Summary: Base class for all UI elements drawn on the `player`'s screen.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Base class for all UI elements drawn on the `player`'s screen.
widget<native><public> := class<abstract><unique><epic_internal>:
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

## Notes
- Because of `<epic_internal>`, it cannot be inherited directly from user code.
