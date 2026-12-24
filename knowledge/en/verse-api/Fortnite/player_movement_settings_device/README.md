# player_movement_settings_device

> Summary: Bundles movement settings such as running and jumping, and lets you add them to or remove them from any player.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it for roles that move differently, such as a faster seeker or a player in heavy armor who cannot jump. The values are set in the Details panel, and Verse only decides who gets them. They stay until you remove them.

To speed someone up for a few seconds, [movement_modulator_device](../movement_modulator_device/README.md) fits better because its effect ends by itself. To calculate the values in code, change the character's movement components directly ([Faster only inside an area](../../../uefn/06_Samples/SpeedZone.md)).

## How to use it
Players move as if through mud while they are inside an area.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

mud_zone_device := class(creative_device):

    @editable
    MudZone:volume_device = volume_device{}

    # Holds the slow movement settings
    @editable
    MudMovement:player_movement_settings_device = player_movement_settings_device{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        MudMovement.RemoveFromAll()
        set Subscriptions = array:
            MudZone.AgentEntersEvent.Subscribe(OnEntered)
            MudZone.AgentExitsEvent.Subscribe(OnExited)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnEntered(Agent:agent):void =
        MudMovement.AddTo(Agent)

    OnExited(Agent:agent):void =
        MudMovement.RemoveFrom(Agent)
```

The call to `RemoveFromAll` is there because, as placed, the device already had the player registered at the start (v44.00). If only some players should get the settings, remove them from everyone first.

### When a player has more than one
Only the registered device with the highest priority applies. Settings are not added together. On a tie, the one added last wins.

This lets you put "mud" on top of the seeker's movement and return to it with `RemoveFrom` when they leave. The priority is set in the Details panel, and Verse can only read it with `GetPriority`.

## Behavior and notes
- It works on players and test players, not on NPCs such as guards or wildlife. `AddTo` does not report failure, so check `GetRegisteredAgents` if you need to know.
- `Disable` stops the effect but keeps the list of players. `Enable` applies it to the same players again. This is easier than removing and re-adding everyone when you want to switch it off for a while.

## Declaration
```verse
# Used to update the player character's movement settings on different movement mode.
player_movement_settings_device<public> := class<concrete><final>(creative_device_base, enableable):
    # Enables this device, allowing its properties to affect the registered player characters' movement.
    Enable<override>():void = external {}

    # Disables this device, revoking its change to the registered player characters.
    # Disabling this does not clear the list of registered players.
    Disable<override>():void = external {}

    # Succeeds if the object is enabled, fails if it's disabled.
    IsEnabled<override>()<transacts><decides>:void = external {}

    # Adds the movement settings to the provided agent, activating if it is in the highest priority.
    #  * The highest priority device is applied to players and test players. Ties are broken by which is applied most recently.
    #  * Fails if the provided agent is unsupported including NPC agents like Guard, Wildlife or Custom NPCs.
    AddTo<public>(Agent:agent):void = external {}

    # Adds the movement settings to all the agents in the scene, activating if it is in the highest priority.
    #  * The highest priority device is applied to players and test players. Ties are broken by which is applied most recently.
    AddToAll<public>():void = external {}

    # Removes the movement settings from the provided agent.
    # Fails if the provided agent doesn't have the movement settings applied.
    RemoveFrom<public>(Agent:agent):void = external {}

    # Removes the movement settings from all the active agents.
    RemoveFromAll<public>():void = external {}

    # Returns the priority of the device, the active device in the highest priority will be applied to the provided agents.
    GetPriority<public>()<reads>:float = external {}

    # Returns the player agents registered to this device.
    GetRegisteredAgents<public>()<reads>:[]agent = external {}
```

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables this device, allowing its settings to affect the registered players. |
| `Disable` | Disables this device and revokes its changes. The list of registered players is kept. |
| `IsEnabled` | Succeeds if the device is enabled, fails if it's disabled. |
| `AddTo` | Adds the movement settings to `Agent`, activating them if this device has the highest priority. |
| `AddToAll` | Adds the movement settings to all agents, activating them if this device has the highest priority. |
| `RemoveFrom` | Removes the movement settings from `Agent`. |
| `RemoveFromAll` | Removes the movement settings from all agents. |
| `GetPriority` | Returns the priority of the device. |
| `GetRegisteredAgents` | Returns the player agents registered to this device. |

## Related
- [Character movement](../../../uefn/04_Gameplay_Platform/CharacterMovementWorkarounds.md)
