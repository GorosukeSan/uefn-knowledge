# class_designer_device

> Summary: Defines a class, a role that bundles attributes and a loadout, and lets you check who has it.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
What the class contains is set in the editor. Use it from Verse when a role changes the rules, such as a room only medics may enter. Switching a player to the class is the job of [class_and_team_selector_device](../class_and_team_selector_device/README.md).

## How to use it
Use `IsOfClass` to check one player and `GetClassMembers` to act on everyone in the class. This example sends a medic who presses the button to the infirmary and tells others why they cannot enter. Give the medic device a number in *Class Identifier* in the editor. It has none by default, so it cannot be chosen as a class to switch to.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

medic_room_device := class(creative_device):

    @editable
    EntryButton:button_device = button_device{}

    @editable
    MedicClass:class_designer_device = class_designer_device{}

    @editable
    RoomTeleporter:teleporter_device = teleporter_device{}

    @editable
    HUDMessage:hud_message_device = hud_message_device{}

    DeniedText<localizes>:message = "Medics only"

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array{EntryButton.InteractedWithEvent.Subscribe(OnPressed)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnPressed(Agent:agent):void =
        if (MedicClass.IsOfClass[Agent]):
            RoomTeleporter.Teleport(Agent)
        else:
            HUDMessage.Show(Agent, DeniedText)
```

Both functions return the state at that moment and do not tell you when a class changes. To act at the moment of the switch, subscribe to `ClassSwitchedEvent` on the device that performs it.

If you set the starting items here and also grant them from Verse, players get them twice. Pick one side ([dividing classes and items](../../../uefn/04_Gameplay_Platform/ItemsInventoryAndClassSetup.md)).

## Declaration
```verse
# Used together with `class_and_team_selector_device` to create class based gameplay. Defines custom class attributes and inventory loadouts.
class_designer_device<public> := class<concrete><final>(creative_device_base):
    # Returns an array of agents that are currently of *Class* defined by this device.
    GetClassMembers<public>()<reads>:[]agent = external {}

    # Is true if `Agent` is on *Class* defined by this device.
    IsOfClass<public>(Agent:agent)<transacts><decides>:void = external {}
```

## Functions
| Function | Description |
| --- | --- |
| `IsOfClass` | Succeeds if the player has this class. |
| `GetClassMembers` | Returns the players who currently have this class. |

## Related
- [class_and_team_selector_device, which switches classes](../class_and_team_selector_device/README.md)
- [Items, inventory and class setup](../../../uefn/04_Gameplay_Platform/ItemsInventoryAndClassSetup.md)
