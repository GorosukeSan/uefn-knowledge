# popup_dialog_device

> Summary: Shows a window with a title, a description and buttons, and tells you which button the player chose.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it when players should read something and give one answer, such as confirming a purchase, picking a destination or accepting rules. You get choices on screen without building a UI.

If no answer is needed, use [hud_message_device](../hud_message_device/README.md). For a branching talk, use [conversation_device](../conversation_device/README.md). To control the look and layout, build a [choice menu](../../../uefn/06_Samples/ChoiceMenu.md) with Verse UI.

## How to use it
Set the text and the number of buttons first, then call `Show(Agent)` to show it to one player. The answer arrives through `RespondingButtonEvent` with the player and the button index. This device asks for confirmation before letting a player in.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

entry_confirm_device := class(creative_device):

    @editable
    EntryButton:button_device = button_device{}

    @editable
    Popup:popup_dialog_device = popup_dialog_device{}

    @editable
    ArenaTeleporter:teleporter_device = teleporter_device{}

    # Index of the "Enter" button
    @editable
    EnterIndex:int = 0

    TitleText<localizes>:message = "Arena"
    DescriptionText<localizes>:message = "Once inside, you cannot leave until the match ends."
    EnterText<localizes>:message = "Enter"
    CancelText<localizes>:message = "Cancel"

    # Players who have not answered yet
    var Waiting:[]agent = array{}
    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        Popup.SetTitleText(TitleText)
        Popup.SetDescriptionText(DescriptionText)
        Popup.SetButtonCount(2)
        Popup.SetButtonText(EnterText, 0)
        Popup.SetButtonText(CancelText, 1)
        set Subscriptions = array:
            EntryButton.InteractedWithEvent.Subscribe(OnEntryPressed)
            Popup.RespondingButtonEvent.Subscribe(OnAnswered)
            Popup.DismissedEvent.Subscribe(OnClosed)
            Popup.TimeOutEvent.Subscribe(OnClosed)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnEntryPressed(Agent:agent):void =
        if (not Waiting.Find[Agent]):
            set Waiting += array{Agent}
        Popup.Show(Agent)

    OnAnswered(Agent:agent, ButtonIndex:int):void =
        set Waiting = Waiting.RemoveAllElements(Agent)
        if (ButtonIndex = EnterIndex):
            ArenaTeleporter.Teleport(Agent)

    OnClosed(Agent:agent):void =
        if (Waiting.Find[Agent]):
            set Waiting = Waiting.RemoveAllElements(Agent)
            Print("Closed without an answer")
```

All answers come to one function, so branch on the index. The index is the same as in `SetButtonText`, so the first button is `0`. Closing the window with Esc counts as pressing *Default Back Button*. That is button 2 by default, so in this example `1` arrives, the same as "Cancel".

`Show` and `Hide` affect one player when you pass an `agent`, and everyone when you pass nothing.

### When the player does not answer
`DismissedEvent` arrives when the window closes, and `TimeOutEvent` when time runs out. However, `DismissedEvent` also arrives after `RespondingButtonEvent` when a button press closes the window, so it does not mean "closed without an answer" on its own. The example keeps the players who have not answered in `Waiting` and treats those still there when the window closes as not having answered.

A time-out only happens when *Use Dialog Timeout* is on. It is off by default, so the window does not close on its own.

`DismissedEvent` also arrives when Verse calls `Hide` (v44.00). If those should not count as unanswered, remove the player from `Waiting` before calling `Hide`.

## Behavior and notes
- Keep the title within 32 characters, the description within 350 and each button within 24.
- An empty button text shows "OK". In v44.00, `GetButtonText` also returned `OK` for a button whose text had not been set.
- `SetButtonCount` does not affect a window that is already open. Call it before `Show`.
- In v44.00, `ShownEvent` did not arrive when `Show` was called while disabled, nor when the device was enabled afterwards. Enable the device, then call `Show` again.
- A device holds one set of text. To show different text to different players at the same time, use separate devices.

## Declaration
```verse
# Used to create HUD text boxes that give players information, and allows responses to be customized to player choices.
popup_dialog_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when *Button <Index>* on this device is pushed by an `agent`.
    # Sends the `agent` that pushed the button.
    # Sends the `int` index of the button that was clicked.
    RespondingButtonEvent<public>:listenable(tuple(agent, int)) = external {}

    # Signaled when this device is shown to an `agent`.
    # Sends the `agent` looking at the popup.
    ShownEvent<public>:listenable(agent) = external {}

    # Signaled when this device is dismissed by an `agent`.
    # Sends the `agent` who dismissed the popup.
    DismissedEvent<public>:listenable(agent) = external {}

    # Signaled when this device times out while an `agent` is looking at it.
    # Sends the `agent` who was looking at the popup.
    TimeOutEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Shows the popup to `Agent`.
    Show<public>(Agent:agent):void = external {}

    # Shows the popup to all `agent`s in the experience.
    Show<public>():void = external {}

    # Hides the popup from `Agent`.
    Hide<public>(Agent:agent):void = external {}

    # Hides the popup from all `agent`s in the experience.
    Hide<public>():void = external {}

    # Sets the number of buttons this popup has.
    # Button Count is not updated on active Popups.
    SetButtonCount<public>(Count:int):void = external {}

    # Returns the *Button Text* for this popup at a specified index.
    GetButtonText<public>(Index:int)<transacts>:string = external {}

    # Sets the *Button Text* for a button at a specific index on this popup.
    #  * `Text` should be no more than `24` characters.
    #  * If `Text` is empty the button will show *OK* instead.
    #  * Button 1 uses `Index` 0.
    SetButtonText<public>(Text:message, Index:int):void = external {}

    # Sets the *Description* text for this popup. `Text` should be no more than `350` characters.
    SetDescriptionText<public>(Text:message):void = external {}

    # Returns the *Description* text for this popup.
    GetDescriptionText<public>()<transacts>:string = external {}

    # Sets the *Title* text for this popup. `Text` should be no more than `32` characters.
    SetTitleText<public>(Text:message):void = external {}

    # Returns the *Title* text for this popup.
    GetTitleText<public>()<transacts>:string = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `RespondingButtonEvent` | `listenable(tuple(agent, int))` | Arrives when a button is pushed. Sends the player and the button index (the first is `0`). |
| `ShownEvent` | `listenable(agent)` | Arrives when the window is shown. Sends the player looking at it. |
| `DismissedEvent` | `listenable(agent)` | Arrives when the window closes, including after a button press. Sends the player. |
| `TimeOutEvent` | `listenable(agent)` | Arrives when the window times out. Sends the player who was looking at it. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Allows the window to be shown. |
| `Disable` | Prevents the window from being shown. |
| `Show` | Shows the window to one player, or to everyone without an argument. |
| `Hide` | Hides the window from one player, or from everyone without an argument. |
| `SetButtonCount` | Sets the number of buttons. Does not affect windows already open. |
| `SetButtonText` | Sets the text of the button at an index (up to 24 characters). The first button is `0`. |
| `GetButtonText` | Returns the text of the button at an index as a `string`. |
| `SetTitleText` | Sets the title (up to 32 characters). |
| `GetTitleText` | Returns the title as a `string`. |
| `SetDescriptionText` | Sets the description (up to 350 characters). |
| `GetDescriptionText` | Returns the description as a `string`. |

## Related
- [Show a choice menu and get the result](../../../uefn/06_Samples/ChoiceMenu.md)
- [Input and interaction devices and components](../../../uefn/04_Gameplay_Platform/InputAndInteractionDevices.md)
