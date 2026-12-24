# player_ui_slot

> Summary: Settings for showing a widget on the screen: its order relative to other screens, and whether it takes the player's input while shown.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary/UI`

## When to use it
Pass it as the second argument: `PlayerUI.AddWidget(Widget, player_ui_slot{…})`. For a single display-only widget such as a score, you can leave it out.

You need it for screens with buttons to press, and to put a widget in front of others.

## How to use it
This notice takes the controls until the player presses "Close".

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Simulation }

CloseText<localizes>:message = "Close"

notice_device := class(creative_device):

    @editable
    OpenButton:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        OpenButton.InteractedWithEvent.Subscribe(OnOpen)

    # Each player gets a separate task, so nobody waits for others to close theirs
    OnOpen(Agent:agent):void =
        if (PlayerUI := GetPlayerUI[player[Agent]]):
            spawn{ShowNotice(PlayerUI)}

    ShowNotice(PlayerUI:player_ui)<suspends>:void =
        CloseButton := button_loud{DefaultText := CloseText}
        Screen := MakeScreen(CloseButton)
        PlayerUI.AddWidget(Screen, player_ui_slot{ZOrder := 100, InputMode := ui_input_mode.All})
        defer:
            PlayerUI.RemoveWidget(Screen)
        PlayerUI.SetFocus(CloseButton)
        CloseButton.OnClick().Await()

    MakeScreen(CloseButton:button_loud):canvas =
        Center := vector2{X := 0.5, Y := 0.5}
        ButtonSlot := canvas_slot:
            Anchors := anchors{Minimum := Center, Maximum := Center}
            Alignment := Center
            Widget := CloseButton
        canvas{Slots := array{ButtonSlot}}
```

With `InputMode` set to `All`, mouse and gamepad input goes to this screen and the button can be pressed. Selecting the first button with `SetFocus` after showing it lets gamepad players press it right away.

`RemoveWidget` is in a `defer`. If a screen is never removed, it not only stays visible but also keeps the character from moving.

## Behavior and notes
- `ZOrder` is the order among the widgets on that player's screen, with higher values in front. The order of children within a `canvas` comes from `ZOrder` in [canvas_slot](../canvas_slot/README.md).
- Leave gaps between kinds of widgets, for example 0 for the score, 100 for menus and 1000 for alerts. Adding more later stays easy.
- With several stacked screens that take input, it is hard to tell which one is in control. Show a confirmation in front within the same `canvas` as the menu, and one screen is enough ([layering](../../../uefn/03_UI_Presentation/WidgetLayeringAndVisibility.md)).

## Declaration
```verse
# `widget` creation configuration options.
player_ui_slot<native><public> := struct:
    # Controls `widget` rendering order. Greater values will be draw in front of lesser values.
    ZOrder<native><public>:type {_X:int where 0 <= _X, _X <= 2147483647} = external {}

    # Controls `widget` input event consumption.
    InputMode<native><public>:ui_input_mode = external {}
```

## Related
- [player_ui](../player_ui/README.md)
- [ui_input_mode](../ui_input_mode/README.md)
