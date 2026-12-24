# billboard_device

> Summary: Shows your own text on a billboard in the world. You can change it while the game is running.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it for text that everyone at that place should see, such as a room name, the best record or the number of players left. For one player's screen, use [hud_message_device](../hud_message_device/README.md). To place buttons or images as well, use a [world space widget](../../../uefn/03_UI_Presentation/WorldSpaceWidgets.md).

## How to use it
Put the text in with `SetText`, then call `UpdateDisplay` to show it. This example shows how many times the goal has been reached.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

goal_board_device := class(creative_device):

    @editable
    Goal:trigger_device = trigger_device{}

    @editable
    Board:billboard_device = billboard_device{}

    CountText<localizes>(Count:int):message = "Goals: {Count}"

    OnBegin<override>()<suspends>:void =
        var Count:int = 0
        loop:
            Board.SetText(CountText(Count))
            Board.UpdateDisplay()
            Goal.TriggeredEvent.Await()
            set Count += 1
```

The text is a `message`, not a `string`. To include numbers or names, prepare a `<localizes>` function with parameters, like `CountText`.

`HideText` hides only the text. To remove the board as well, turn off the border with `SetShowBorder(false)`. That also removes the collision, so take care if the board serves as a platform or wall.

## Behavior and notes
- The text size is 8 to 24. In v44.00, 48 became 24 and a negative value became 8.
- With the default settings, the text size was 12 and the border was off (v44.00).

## Declaration
```verse
# Used to display custom text messages on a billboard.
billboard_device<public> := class<concrete><final>(creative_device_base):
    # Shows the billboard text.
    ShowText<public>():void = external {}

    # Hides the billboard text.
    HideText<public>():void = external {}

    # Updates the device display to show the current *Text*.
    UpdateDisplay<public>():void = external {}

    # Sets the visibility of the device border mesh. This also determines whether the device collision is enabled.
    SetShowBorder<public>(Show:logic):void = external {}

    # Returns `true` if the device border is enabled.
    GetShowBorder<public>()<transacts>:logic = external {}

    # Sets the device *Text*.
    SetText<public>(Text:message):void = external {}

    # Sets the *Text Size* of the device *Text*. Clamped to range [8, 24].
    SetTextSize<public>(Size:int):void = external {}

    # Returns the *Text Size* of the device *Text*.
    GetTextSize<public>()<transacts>:int = external {}
```

## Functions
| Function | Description |
| --- | --- |
| `SetText` | Sets the text. |
| `UpdateDisplay` | Updates the board to show the current text. |
| `ShowText` | Shows the text. |
| `HideText` | Hides the text. |
| `SetTextSize` | Sets the text size, clamped to 8 to 24. |
| `GetTextSize` | Returns the text size. |
| `SetShowBorder` | Shows or hides the border. This also turns the collision on or off. |
| `GetShowBorder` | Returns `true` if the border is shown. |

## Related
- [World space widgets](../../../uefn/03_UI_Presentation/WorldSpaceWidgets.md)
