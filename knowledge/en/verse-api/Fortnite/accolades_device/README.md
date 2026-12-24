# accolades_device

> Summary: Gives Battle Pass XP to players on your island.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it for milestones such as finishing a round or defeating a boss, when you want a reward apart from the island's own points. The amount and conditions are set in the editor. Verse only decides when and to whom.

## How to use it
Pass the player who earned it to `Award(Agent)`. This example gives it once to each player who reaches the goal.

To give it to that player only, leave *Triggering Player Only* on in the editor. It is on when you place the device.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

goal_accolade_device := class(creative_device):

    @editable
    Goal:trigger_device = trigger_device{}

    # Used only for the goal. Triggering Player Only is on
    @editable
    Accolade:accolades_device = accolades_device{}

    OnBegin<override>()<suspends>:void =
        var Awarded:[]agent = array{}
        loop:
            MaybeAgent := Goal.TriggeredEvent.Await()
            if (Agent := MaybeAgent?, not Awarded.Find[Agent]):
                set Awarded += array{Agent}
                Accolade.Award(Agent)
```

It remembers who has received the reward so that the same action does not pay out again and again. Epic adjusts the XP after publishing, so use one device for one action and avoid awarding too often. See [designing accolades](../../../uefn/04_Gameplay_Platform/AccoladesDevice.md) for how often to award.

`TestAwardEvent` is for checking during editing that the award is given correctly. It only arrives on unpublished islands, so do not build game logic on it.

## Declaration
```verse
# Used to set up islands so players will earn Battle Pass XP when they interact with your island. Accolades are achievements or accomplishments that players can complete to earn XP.
accolades_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when testing the accolade to make sure it is awarded as expected. Only signals within unpublished island environments.
    # Sends the `agent` receiving the achievement.
    TestAwardEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Awards the XP to `agent`.
    Award<public>(Agent:agent):void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `TestAwardEvent` | `listenable(agent)` | Arrives when the award is tested (unpublished islands only). Sends the recipient. |

## Functions
| Function | Description |
| --- | --- |
| `Award` | Awards the XP to a player. |
| `Enable` | Enables the device. |
| `Disable` | Disables the device. |

## Related
- [Designing accolades (XP)](../../../uefn/04_Gameplay_Platform/AccoladesDevice.md)
