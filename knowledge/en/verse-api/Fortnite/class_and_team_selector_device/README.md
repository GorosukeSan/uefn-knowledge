# class_and_team_selector_device

> Summary: Switches a player to the class or team chosen in the editor.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it to change a role or side during the game, such as a "become a medic" button or a team selection room. What a class contains, such as health and loadout, is made with [class_designer_device](../class_designer_device/README.md). This device decides when and for whom the switch happens.

To compute the team in code, for example joining the smaller side, `AddToTeam` of [fort_team_collection](../fort_team_collection/README.md) fits better ([team balance sample](../../../uefn/06_Samples/TeamBalance.md)). To let players choose on screen, there is [class_selector_ui_device](../class_selector_ui_device/README.md).

## How to use it
Every function takes only the player to switch. The destination is not a parameter, so place one device per role and set the destination with *Class to Switch To* and *Team To Switch To* in the editor. This example switches the player who pressed the medic button and tells them about it.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

medic_locker_device := class(creative_device):

    @editable
    MedicButton:button_device = button_device{}

    # Set Class to Switch To to the class ID of the medic
    @editable
    MedicSelector:class_and_team_selector_device = class_and_team_selector_device{}

    @editable
    HUDMessage:hud_message_device = hud_message_device{}

    ChangedText<localizes>:message = "You are now a medic"

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array:
            MedicButton.InteractedWithEvent.Subscribe(OnPressed)
            MedicSelector.ClassSwitchedEvent.Subscribe(OnClassSwitched)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnPressed(Agent:agent):void =
        MedicSelector.ChangeClass(Agent)

    OnClassSwitched(Agent:agent):void =
        HUDMessage.Show(Agent, ChangedText)
```

The notice is shown from `ClassSwitchedEvent`, not on the line after `ChangeClass`, so only players who really switched see it. The device also switches a player who only steps into the zone around it. To limit it to the button, place the device out of the players' reach.

## Behavior and notes
- With the default settings, `ChangeTeam` and `ChangeTeamAndClass` did not change the team (v44.00), because both destinations are *Don't Override*. If a call has no effect, check the destination in the editor first.
- If *Respawn Player On Switch* is on, the switch also arrives as an elimination. An island that ends by counting eliminations may end right after it starts ([eliminations and respawns](../../../uefn/04_Gameplay_Platform/EliminationRespawnAndEndCondition.md), sections 11 and 12).
- Applying a class again every round clears the inventory. It is easier to apply the class once at the start and grant weapons from Verse ([classes and items](../../../uefn/04_Gameplay_Platform/ItemsInventoryAndClassSetup.md), section 1).

## Declaration
```verse
# Used together with `class_designer_device` to control how/when created classes can be accessed by `agent`s.
class_and_team_selector_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when an `agent` changes class.
    # Sends the `agent` whose class changed.
    ClassSwitchedEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` changes teams.
    # Sends the `agent` whose team changed.
    TeamSwitchedEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Changes the `Agent`'s class.
    ChangeClass<public>(Agent:agent):void = external {}

    # Changes the `Agent`'s team.
    ChangeTeam<public>(Agent:agent):void = external {}

    # Changes the `Agent`'s team and class.
    ChangeTeamAndClass<public>(Agent:agent):void = external {}

    # Changes the selecting team.
    ChangeSelectorTeam<public>(Agent:agent):void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `ClassSwitchedEvent` | `listenable(agent)` | Arrives when a player changes class. Sends the player. |
| `TeamSwitchedEvent` | `listenable(agent)` | Arrives when a player changes teams. Sends the player. |

## Functions
| Function | Description |
| --- | --- |
| `ChangeClass` | Changes the player's class. |
| `ChangeTeam` | Changes the player's team. |
| `ChangeTeamAndClass` | Changes both the team and the class. |
| `ChangeSelectorTeam` | Changes the selecting team. |
| `Enable` | Enables the device. |
| `Disable` | Disables the device. |

## Related
- [class_designer_device, which defines a class](../class_designer_device/README.md)
- [Items, inventory and class setup](../../../uefn/04_Gameplay_Platform/ItemsInventoryAndClassSetup.md)
