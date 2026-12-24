# widget_message
> Summary: The value UI events pass to your function. It holds who acted (`Player`) and which widget they acted on (`Source`).
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary/UI`

## When to use it
It is the parameter of functions subscribed to events such as `button.OnClick()` and `slider_regular.OnValueChanged()`. If you wait with `Await()` instead, you get it as the return value.

`Player` helps when everyone sees the same screen: only the player who clicked buys the item, or only their screen closes.

`Source` has the type `widget`, so you cannot read a number or a price from it. For a screen with a row of buttons, create one object per button that holds its number or price, and subscribe a function of that object.

## How to use it
This example adds a point only for the player who clicked.

(type-checked, v44.10)
```verse
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Simulation }

click_score := class:
    var Scores:[player]int = map{}

    # Call this for each player's button when you show the screen
    Watch(Button:button_loud):cancelable =
        Button.OnClick().Subscribe(OnClicked)

    OnClicked(Message:widget_message):void =
        Current := Scores[Message.Player] or 0
        if (set Scores[Message.Player] = Current + 1) {}
```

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
| Field | Type | Description |
| --- | --- | --- |
| `Player` | `player` | The player who acted. |
| `Source` | `widget` | The widget they acted on. |

## Related
- [Choice menu](../../../uefn/06_Samples/ChoiceMenu.md)
