# slider_regular
> Summary: Lets a player choose a number by dragging a handle, and shows the value as a number. Use it on settings screens for volume, time limits or player counts.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/UI`

## When to use it
Use it for choosing from a range of numbers. If the choices are fixed, such as Easy, Normal and Hard, a row of buttons is easier. For a bar that only displays something, such as remaining health, use a [color_block](../../UnrealEngine/color_block/README.md).

## How to use it
This example shows a slider in the center of the screen, lets the player choose a number of minutes, and sets the length of a timer when they press "OK".

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Simulation }
using { /Verse.org/Verse }

DecideText<localizes>:message = "OK"

timer_setting_device := class(creative_device):

    @editable
    OpenButton:button_device = button_device{}

    @editable
    RoundTimer:timer_device = timer_device{}

    var Minutes:int = 3

    OnBegin<override>()<suspends>:void =
        OpenButton.InteractedWithEvent.Subscribe(OnOpen)

    OnOpen(Agent:agent):void =
        if (PlayerUI := GetPlayerUI[player[Agent]]):
            spawn{RunSetting(PlayerUI)}

    RunSetting(PlayerUI:player_ui)<suspends>:void =
        MinuteSlider := slider_regular:
            DefaultMinValue := 1.0
            DefaultMaxValue := 10.0
            DefaultStepSize := 1.0
            DefaultValue := Minutes * 1.0
        DecideButton := button_loud{DefaultText := DecideText}
        Screen := MakeScreen(MinuteSlider, DecideButton)
        PlayerUI.AddWidget(Screen, player_ui_slot{InputMode := ui_input_mode.All})
        defer:
            PlayerUI.RemoveWidget(Screen)
        PlayerUI.SetFocus(MinuteSlider)
        DecideButton.OnClick().Await()
        Picked := MinuteSlider.GetValue()
        if (NewMinutes := Round[Picked]):
            set Minutes = NewMinutes
            RoundTimer.SetMaxDuration(NewMinutes * 60.0)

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

The value is read with `GetValue()` only after "OK" is pressed. Writing it to `Minutes` on every move would mix in the unfinished choice of another player who has the screen open at the same time. `GetValue()` cannot be called inside an `if` condition (error 3512), so the example stores it in a variable first.

To use the value while it moves, subscribe to `OnValueChanged`. It passes the player and the widget, not the new value, so read it with `GetValue()` when the event arrives.

`DefaultStepSize` is the amount per step with a controller or the keyboard, not with the mouse. Round the value yourself if you need whole numbers or steps of 5.

## Behavior and notes
- With nothing written, the range is 0.0–1.0, the step is 0.01 and the handle starts at 1.0 (v44.00).
- `SetValue` moves a value outside the range to the nearest end: 50 on a 0–10 slider became 10 (v43.12). It does not snap to steps, so 3.3 with a step of 2 stays 3.3 (v44.00).
- `SetValue` from code did not send `OnValueChanged` (v44.00). For something like "reset to default", call your own update function after changing the value.
- Changing the range later does not adjust the current value. With the value at 8, lowering the maximum to 5 left `GetValue()` at 8 (v44.00). Call `SetValue(GetValue())` after `SetMaxValue` or `SetMinValue` to bring it into range.
- Raising the minimum above the maximum raises the maximum to the same value. A negative step became 0 (v44.00).

## Declaration
```verse
# Slider with a text value. Displays a slider, its progress bar and value.
slider_regular<native><public> := class<final>(widget):
    # The value to display to the user. Used only during initialization of the widget and not modified by SetValue.
    DefaultValue<native><public>:float = external {}

    # The minimum value that the slider can haver. Used only during initialization of the widget and not modified by SetMinValue.
    DefaultMinValue<native><public>:float = external {}

    # The maximum value that the slider can haver. Used only during initialization of the widget and not modified by SetMaxValue.
    DefaultMaxValue<native><public>:float = external {}

    # The amount to adjust the value by, when using a controller or keyboard. Used only during initialization of the widget and not modified by SetStepSize.
    DefaultStepSize<native><public>:float = external {}

    # Sets the value of the slider, will clamp the value to be within the sliders minimum and maximum value.
    SetValue<native><public>(InValue:float):void

    # Gets the value of the slider.
    GetValue<native><public>():float

    # Sets the minimum value of the slider, will enforce that the sliders maximum value is always larger than or equal to the minimum value.
    SetMinValue<native><public>(InMinValue:float):void

    # Gets the minimum value of the slider.
    GetMinValue<native><public>():float

    # Sets the maximum value of the slider, will enforce that the sliders maximum value is always larger than or equal to the minimum value.
    SetMaxValue<native><public>(InMaxValue:float):void

    # Gets the maximum value of the slider.
    GetMaxValue<native><public>():float

    # Sets the amount to adjust the value by, when using a controller or keyboard.
    SetStepSize<native><public>(InValue:float):void

    # Gets the amount to adjust the value by.
    GetStepSize<native><public>():float

    # Subscribable event that fires when the value of the slider has changed.
    OnValueChanged<public>():listenable(widget_message) = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `DefaultValue` | `float` | Value at creation. Defaults to 1.0. |
| `DefaultMinValue` | `float` | Minimum at creation. Defaults to 0.0. |
| `DefaultMaxValue` | `float` | Maximum at creation. Defaults to 1.0. |
| `DefaultStepSize` | `float` | Step at creation. Defaults to 0.01. |

## Functions
| Function | Description |
| --- | --- |
| `OnValueChanged` | Returns the event sent when the handle is moved. |
| `SetValue` | Changes the value, limited to the range. |
| `GetValue` | Returns the current value. |
| `SetMinValue`, `SetMaxValue` | Change the ends of the range. The maximum always stays at or above the minimum. |
| `GetMinValue`, `GetMaxValue` | Return the ends of the range. |
| `SetStepSize` | Changes the amount per step with a controller or the keyboard. |
| `GetStepSize` | Returns the amount per step. |

## Related
- [player_ui](../../UnrealEngine/player_ui/README.md)
- [Building UI in Verse only](../../../uefn/03_UI_Presentation/VerseOnlyUI.md)
