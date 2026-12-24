# class_selector_ui_device

> Summary: Shows a screen where players choose their class. Verse receives the number of the class they chose.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it for games where players pick a role such as warrior, thief or mage. Build the classes with [class_designer_device](../class_designer_device/README.md). To switch classes on touch without a screen, use [class_and_team_selector_device](../class_and_team_selector_device/README.md).

## How to use it
Make each class with its own `class_designer_device`, and keep *Visible in UI* on, which is the default, so that it can be chosen. An island can have only one class selector UI device.

By default the screen opens when a player spawns, and a class is chosen automatically after 30 seconds. This example adds a button for choosing again and gives extra equipment that matches the class.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

class_equipment_device := class(creative_device):

    @editable
    ClassUI:class_selector_ui_device = class_selector_ui_device{}

    @editable
    ChangeButton:button_device = button_device{}

    # In the order of class 1, 2, 3 ...
    @editable
    EquipmentGranters:[]item_granter_device = array{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array:
            ChangeButton.InteractedWithEvent.Subscribe(OnChangePressed)
            ClassUI.ClassChangedEvent.Subscribe(OnClassChanged)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnChangePressed(Agent:agent):void =
        ClassUI.Show(Agent)

    OnClassChanged(Agent:agent, ClassNumber:int):void =
        if (Granter := EquipmentGranters[ClassNumber - 1]):
            Granter.GrantItem(Agent)
```

`ClassChangedEvent` sends the person and the class number together. Class numbers start at 1 but array indexes start at 0, so the code subtracts 1. If the array has no such entry, the `if` fails and nothing is granted.

### Two similar events
`ClassSelectedEvent` arrives when a class is selected, and `ClassChangedEvent` when the class actually changes. For anything that depends on the new class, such as equipment, use the second one.

## Behavior and notes
- When a player changes class from the map screen, the change takes effect at the next respawn by default. *Change on Next Respawn* controls this.
- To show the screen only when you decide, change *Show Popup UI* to *Manually Only* and call `Show(Agent)`.
- By default the screen has no close button. If you turn on *Show Close Button*, some people will close it without choosing, so decide what happens next with `UIClosedEvent`.

## Declaration
```verse
# Used to allow players to select their *Class* from a *Class Selector UI*.
class_selector_ui_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when an `agent` selects a class.
    # Sends the `agent` that selected a class.
    ClassSelectedEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` changes a class.
    # Sends the `agent` that selected a class and the `int` class that the player has changed to.
    ClassChangedEvent<public>:listenable(tuple(agent, int)) = external {}

    # Signaled when an `agent` closes the UI.
    # Sends the `agent` that closed the UI.
    UIClosedEvent<public>:listenable(agent) = external {}

    # Signaled when the UI is opened.
    # Sends the `agent` that is responsible for opening the UI.
    UIOpenedEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Show the *Class Selector UI* to `Agent`.
    Show<public>(Agent:agent):void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `ClassSelectedEvent` | `listenable(agent)` | Sends the person who selected a class. |
| `ClassChangedEvent` | `listenable(tuple(agent, int))` | Sends the person whose class changed and the number of the new class. |
| `UIClosedEvent` | `listenable(agent)` | Sends the person who closed the screen. |
| `UIOpenedEvent` | `listenable(agent)` | Sends the person who opened the screen. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables the device. |
| `Disable` | Disables the device. |
| `Show` | Shows the class selection screen to the person. |
