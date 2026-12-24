# button
> Summary: Turns any single widget into a button that reacts wherever it is clicked. Use it for picture cards and buttons with your own colors.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary/UI`

## When to use it
For a plain text button, the [text_button_base](../../Fortnite/text_button_base/README.md) family such as `button_loud` is quicker. Its look is fixed, but it already shows when it is selected.

With `button` you design the look yourself, and nothing changes when it is selected. Use `HighlightEvent` and `UnhighlightEvent` to change the color of the card or similar, so players can tell which one they are on.

## How to use it
This example shows two cards to whoever presses a button device and grants the weapon of the card they pick. The selected card turns gold.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

SwordText<localizes>:message = "Sword"
BowText<localizes>:message = "Bow"

# One card. Its color is changed through Frame
choice_card := class:
    Text:message
    Frame:color_block = color_block:
        DefaultColor := NamedColors.DimGray
        DefaultDesiredSize := vector2{X := 240.0, Y := 120.0}

    Make():button =
        Label := text_block{DefaultText := Text, DefaultTextColor := NamedColors.White}
        Face := overlay:
            Slots := array:
                overlay_slot{Widget := Frame}
                overlay_slot{Widget := Label}
        button{Slot := button_slot{Widget := Face}}

weapon_choice_device := class(creative_device):

    @editable
    OpenButton:button_device = button_device{}

    @editable
    SwordGranter:item_granter_device = item_granter_device{}

    @editable
    BowGranter:item_granter_device = item_granter_device{}

    OnBegin<override>()<suspends>:void =
        OpenButton.InteractedWithEvent.Subscribe(OnOpen)

    OnOpen(Agent:agent):void =
        if (PlayerUI := GetPlayerUI[player[Agent]]):
            spawn{RunChoice(Agent, PlayerUI)}

    RunChoice(Agent:agent, PlayerUI:player_ui)<suspends>:void =
        SwordCard := choice_card{Text := SwordText}
        BowCard := choice_card{Text := BowText}
        SwordButton := SwordCard.Make()
        BowButton := BowCard.Make()
        Screen := MakeScreen(SwordButton, BowButton)
        PlayerUI.AddWidget(Screen, player_ui_slot{InputMode := ui_input_mode.All})
        defer:
            PlayerUI.RemoveWidget(Screen)
        # The first card is selected here, so set its color too
        PlayerUI.SetFocus(SwordButton)
        SwordCard.Frame.SetColor(NamedColors.Gold)
        race:
            block:
                SwordButton.OnClick().Await()
                SwordGranter.GrantItem(Agent)
            block:
                BowButton.OnClick().Await()
                BowGranter.GrantItem(Agent)
            FollowHighlight(SwordButton, SwordCard, BowCard)
            FollowHighlight(BowButton, BowCard, SwordCard)

    # Turn the selected card gold and the other one back
    FollowHighlight(Button:button, Card:choice_card, Other:choice_card)<suspends>:void =
        loop:
            Button.HighlightEvent().Await()
            Card.Frame.SetColor(NamedColors.Gold)
            Other.Frame.SetColor(NamedColors.DimGray)

    MakeScreen(Left:button, Right:button):canvas =
        Row := stack_box:
            Orientation := orientation.Horizontal
            Slots := array:
                stack_box_slot{Widget := Left, Padding := margin{Right := 24.0}}
                stack_box_slot{Widget := Right}
        Center := vector2{X := 0.5, Y := 0.5}
        RowSlot := canvas_slot:
            Anchors := anchors{Minimum := Center, Maximum := Center}
            Alignment := Center
            Widget := Row
        canvas{Slots := array{RowSlot}}
```

The look of the card is gathered in an `overlay`, which goes into `Widget` of the `button_slot`. A button holds a single widget, so combine a background and text in a container first.

One of the two cards is always selected here, so `HighlightEvent` is enough. On a screen where the color should go back when the cursor leaves, wait for `UnhighlightEvent` in the same way.

All three events pass a [widget_message](../widget_message/README.md). `Player` tells you who clicked. For "which card", wait on each card separately, as here, and you do not have to look it up.

## Behavior and notes
### The card selected at the start
Selecting a button with `player_ui.SetFocus` did not send `HighlightEvent` (v44.00, waiting 0.2 seconds). Change the color of the first card yourself when you call `SetFocus`.

A card selected only with `SetFocus` did not send `UnhighlightEvent` when it was removed from the screen either (v44.00). If you show the same card again, restore its color when you remove it.

### Replacing the content
`SetWidget` replaces the content. The old content is not destroyed, so you can use it in another container. `Slot` keeps the value from creation: reading it after `SetWidget` still returns the old content. Keep the current content in your own variable if you need it.

### Clicking with a key
Put an input action into `TriggeringInputAction` and that key also sends `OnClick`. The mapping that contains the action has to be added with `AddInputMapping` ([input while a menu is open](../../../uefn/03_UI_Presentation/MenuInputMapping.md), section 8).

## Declaration
```verse
# Button is a container of a single child widget slot and fires the OnClick event when the button is clicked.
button<native><public> := class<final>(widget):
    # The child widget of the button. Used only during initialization of the widget and not modified by SetSlot.
    Slot<native><public>:button_slot

    # Sets the child widget slot.
    SetWidget<native><public>(InSlot:button_slot):void

    # Subscribable event that fires when the button is clicked.
    OnClick<public>():listenable(widget_message) = external {}

    HighlightEvent<public>():listenable(widget_message) = external {}

    UnhighlightEvent<public>():listenable(widget_message) = external {}

    # The UI input action that will trigger the Click event of this button.
    var TriggeringInputAction<public>:?input_action(logic) = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Slot` | `button_slot` | The content at creation. Not changed by `SetWidget`. |
| `TriggeringInputAction` | `?input_action(logic)` | An input action that also clicks this button. |

## Functions
| Function | Description |
| --- | --- |
| `OnClick` | Returns the event sent on a click. |
| `HighlightEvent` | Returns the event sent when the button is highlighted, for example by the mouse. |
| `UnhighlightEvent` | Returns the event sent when the highlight goes away. |
| `SetWidget` | Replaces the content. |

## Related
- [Controller navigation](../../../uefn/03_UI_Presentation/GamepadFocusNavigation.md)
- [Building UI in Verse only](../../../uefn/03_UI_Presentation/VerseOnlyUI.md)
