# widget

> Summary: The base type of everything shown on the screen. For text, buttons and containers alike, showing, hiding, enabling and disabling are done with the functions here.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary/UI`

## When to use it
You cannot create this type itself; create a [text_block](../../Fortnite/text_block/README.md), a [canvas](../canvas/README.md) and so on. It is also the parameter type for functions that accept any widget.

## How to use it
This is part of a shop screen. While there are not enough coins, the button is disabled and the reason appears below it.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

# Disables the buy button and shows why while there are not enough coins
buy_panel := class:
    Price:int = 50

    BuyText<localizes>(Cost:int):message = "Buy ({Cost})"
    ShortText<localizes>:message = "Not enough coins"

    BuyButton:button_loud = button_loud{}
    Notice:text_block = text_block{DefaultTextColor := NamedColors.Orange}

    Make():stack_box =
        BuyButton.SetText(BuyText(Price))
        Notice.SetText(ShortText)
        stack_box:
            Orientation := orientation.Vertical
            Slots := array:
                stack_box_slot{Widget := BuyButton}
                stack_box_slot{Widget := Notice}

    # Call this whenever the number of coins changes
    Refresh(Coins:int):void =
        CanBuy := logic{Coins >= Price}
        BuyButton.SetEnabled(CanBuy)
        # With Hidden, the button does not move when the notice disappears
        Notice.SetVisibility(if (CanBuy?) then widget_visibility.Hidden else widget_visibility.Visible)
```

The widgets stay on the screen and only their state changes. With one `Refresh` called whenever the coins change, the display never gets out of step.

## Choosing how to hide
| Value | Visible | Space |
| --- | --- | --- |
| `Visible` | Yes | Taken |
| `Hidden` | No | Still taken |
| `Collapsed` | No | Closed up |

Use `Hidden` for a notice that comes and goes, and `Collapsed` to do away with an unused row. A widget you will not show again should be removed with `RemoveWidget`, not hidden.

## Behavior and notes
### You read only the widget's own setting
Hiding a parent hides everything inside, but `GetVisibility()` of a child still returns `Visible`. `IsEnabled()` is the same: it returns `true` for a child of a disabled parent. To know whether something can be seen now, follow the parents with `GetParentWidget[]` and check each.

### The button selected by a controller
If you collapse the selected button, a controller can no longer operate the menu. Call [SetFocus](../player_ui/README.md) on a button that remains before hiding it.

### When there is no parent
`GetRootWidget[]` fails until the widget is on the screen. After that it returns the outermost widget however deep the nesting. `GetParentWidget[]` fails for that outermost widget and for a widget taken out with `RemoveWidget`.

It also failed in a v44.00 test for a widget passed through `Slots` when the container was created. If you intend to follow the parents of a widget, add it with `AddWidget`.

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
| Function | Description |
| --- | --- |
| `SetVisibility` | Shows or hides the widget. |
| `GetVisibility` | Returns this widget's own setting, not its parents'. |
| `SetEnabled` | Sets whether it can be operated. A disabled button turns gray. |
| `IsEnabled` | Returns `true` if this widget itself is enabled, regardless of its parents. |
| `GetParentWidget` | Returns the containing widget. Fails if there is none. |
| `GetRootWidget` | Returns the outermost widget. Fails if not on the screen. |

## Related
- [player_ui](../player_ui/README.md)
- [Layering and blocking](../../../uefn/03_UI_Presentation/WidgetLayeringAndVisibility.md)
- [Controller navigation](../../../uefn/03_UI_Presentation/GamepadFocusNavigation.md)
