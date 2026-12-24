# text_button_base
> Summary: The base type of `button_loud`, `button_regular` and `button_quiet`. These functions are all you need for an ordinary button with text.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/UI`

## When to use it
You can neither create this type nor derive from it (`<abstract><epic_internal>`). Create one of the three instead. They share the same functions and differ in how strongly they stand out: use `button_loud` for the main choice and `button_quiet` for something like "Cancel", and players can tell them apart.

To put a picture inside or design the shape yourself, use [button](../../UnrealEngine/button/README.md).

## How to use it
This example shows "Buy" and "Cancel" in the center of the screen of whoever presses the button device, and grants an item only on "Buy".

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Simulation }

BuyText<localizes>:message = "Buy"
CancelText<localizes>:message = "Cancel"

confirm_device := class(creative_device):

    @editable
    ShopButton:button_device = button_device{}

    @editable
    ItemGranter:item_granter_device = item_granter_device{}

    OnBegin<override>()<suspends>:void =
        ShopButton.InteractedWithEvent.Subscribe(OnShop)

    OnShop(Agent:agent):void =
        if (PlayerUI := GetPlayerUI[player[Agent]]):
            spawn{RunShop(Agent, PlayerUI)}

    RunShop(Agent:agent, PlayerUI:player_ui)<suspends>:void =
        Confirmed := ConfirmPurchase(PlayerUI)
        if (Confirmed?):
            ItemGranter.GrantItem(Agent)

    # true if "Buy" was pressed
    ConfirmPurchase(PlayerUI:player_ui)<suspends>:logic =
        BuyButton := button_loud{DefaultText := BuyText}
        CancelButton := button_quiet{DefaultText := CancelText}
        Screen := MakeScreen(BuyButton, CancelButton)
        PlayerUI.AddWidget(Screen, player_ui_slot{InputMode := ui_input_mode.All})
        defer:
            PlayerUI.RemoveWidget(Screen)
        PlayerUI.SetFocus(CancelButton)
        race:
            block:
                BuyButton.OnClick().Await()
                true
            block:
                CancelButton.OnClick().Await()
                false

    # Stack the buttons and put them in the center of the screen
    MakeScreen(Top:widget, Bottom:widget):canvas =
        Menu := stack_box:
            Orientation := orientation.Vertical
            Slots := array:
                stack_box_slot{Widget := Top, Padding := margin{Bottom := 16.0}}
                stack_box_slot{Widget := Bottom}
        Center := vector2{X := 0.5, Y := 0.5}
        MenuSlot := canvas_slot:
            Anchors := anchors{Minimum := Center, Maximum := Center}
            Alignment := Center
            Widget := Menu
        canvas{Slots := array{MenuSlot}}
```

`OnClick()` needs the parentheses because it is a function that returns the event. With `race`, clicking one button ends the wait for the other, so you do not have to call `Cancel()`.

If the screen stays open and the button is clicked many times, use `OnClick().Subscribe(Function)`. Call `Cancel()` on the returned `cancelable` when you remove the screen.

## Behavior and notes
- `SetText` works before and after the button is on screen, so switching "Ready" to "Cancel ready" does not need a new button.
- `GetText()` returns the `string` shown now. Do not use it to tell which button was clicked: the check breaks as soon as you edit the wording.
- To make a button unusable, call `SetEnabled(false)`, inherited from [widget](../../UnrealEngine/widget/README.md).
- Put an input action into `TriggeringInputAction` to click with a key. You also have to add its mapping with `AddInputMapping` ([input while a menu is open](../../../uefn/03_UI_Presentation/MenuInputMapping.md), section 8).

## Declaration
```verse
# Button with text message common base class. Displays a button with a custom message string.
text_button_base<native><public> := class<abstract><epic_internal>(widget):
    # The text to display to the user. Used only during initialization of the widget and not modified by SetText.
    DefaultText<localizes><native><public>:message = external {}

    # Subscribable event that fires when the button is clicked.
    OnClick<public>():listenable(widget_message) = external {}

    # Sets the text displayed in the widget.
    SetText<native><public>(InText:message):void

    # Gets the text currently in the widget.
    GetText<native><public>():string

    # The UI input action that will trigger the Click event of this button.
    var TriggeringInputAction<public>:?input_action(logic) = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `DefaultText` | `message` | Text at creation. Not changed by `SetText`. |
| `TriggeringInputAction` | `?input_action(logic)` | An input action that also clicks this button. |

## Functions
| Function | Description |
| --- | --- |
| `OnClick` | Returns the event sent on a click. |
| `SetText` | Changes the text. |
| `GetText` | Returns the current text as a `string`. |

## Related
- [Confirmation dialog](../../../uefn/06_Samples/DialogBox.md)
- [player_ui (opening and closing a menu)](../../UnrealEngine/player_ui/README.md)
