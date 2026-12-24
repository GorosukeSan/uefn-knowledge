# prop_o_matic_manager_device

> Summary: Sets the rules for the Prop-O-Matic, the weapon that disguises players as props, including when disguised players are revealed.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it for prop hunt games where players hide by turning into objects. For fixed hiding spots, use [hiding_prop_device](../hiding_prop_device/README.md).

It only sets the rules and does not hand out the weapon. Give the hiding side a Prop-O-Matic, for example with [item_granter_device](../item_granter_device/README.md).

## How to use it
If hiding is too strong, the round never ends, so make it harder over time. This example reveals nobody for the first 60 seconds, then pings every 20 seconds, and every 5 seconds near the end.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

prop_hunt_pace_device := class(creative_device):

    @editable
    Manager:prop_o_matic_manager_device = prop_o_matic_manager_device{}

    @editable
    QuietSeconds:float = 60.0

    @editable
    MiddleSeconds:float = 120.0

    OnBegin<override>()<suspends>:void =
        Manager.SetShowPropsRemaining(true)
        Manager.SetPingProps(false)
        Sleep(QuietSeconds)
        Manager.SetPingFrequency(20.0)
        Manager.SetPingProps(true)
        Sleep(MiddleSeconds)
        Manager.SetPingFrequency(5.0)
```

A ping tells the seekers where a disguised player is. `SetPingProps` turns automatic pings on or off, and `SetPingFrequency` sets the interval.

### Pinging only at chosen moments
You can also turn automatic pings off and send them from code: `PingPlayerProps` for everyone, or `PingPlayerProp(Agent)` for one person. Check `IsPlayerProp[Agent]` first to pick only people who are disguised.

## Behavior and notes
- Disguising sends two events: `BeginEnteringDisguiseEvent` when it starts and `FinishEnteringDisguiseEvent` when it is complete. To count hidden players, pair the second one with `ExitingDisguiseEvent`.

## Declaration
```verse
# Allows customization of the Prop-o-Matic weapon functions and how the game reacts to players using it.
prop_o_matic_manager_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when an `agent` begins entering a disguise.
    # Sends the `agent` that began entering the disguise.
    BeginEnteringDisguiseEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` finishes entering a disguise.
    # Sends the `agent` that finished entering the disguise.
    FinishEnteringDisguiseEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` exits a disguise.
    # Sends the `agent` that exited the disguise.
    ExitingDisguiseEvent<public>:listenable(agent) = external {}

    # Signaled when a player prop has been pinged.
    # Sends the `agent` that was pinged.
    PingPlayerPropEvent<public>:listenable(agent) = external {}

    # Signaled when all player props have been pinged.
    PingAllPlayerPropsEvent<public>:listenable(tuple()) = external {}

    # Toggle Pinging props on/off.
    SetPingProps<public>(On:logic):void = external {}

    # Adjust the ping time.
    SetPingFrequency<public>(Time:float):void = external {}

    # Toggle showing the props remaining on the UI.
    SetShowPropsRemaining<public>(On:logic):void = external {}

    # Toggle showing the prop ping cooldown.
    SetShowPropPingCooldown<public>(On:logic):void = external {}

    # Manually ping all players that are currently hiding as props.
    PingPlayerProps<public>():void = external {}

    # Manually ping a specific player if they are currently a prop.
    PingPlayerProp<public>(Agent:agent):void = external {}

    # Returns whether a player is currently hiding or not.
    IsPlayerProp<public>(Agent:agent)<transacts><decides>:void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `BeginEnteringDisguiseEvent` | `listenable(agent)` | Sends the person who started to disguise. |
| `FinishEnteringDisguiseEvent` | `listenable(agent)` | Sends the person whose disguise is complete. |
| `ExitingDisguiseEvent` | `listenable(agent)` | Sends the person who left their disguise. |
| `PingPlayerPropEvent` | `listenable(agent)` | Sends the person who was pinged. |
| `PingAllPlayerPropsEvent` | `listenable(tuple())` | Arrives when every disguised player has been pinged. |

## Functions
| Function | Description |
| --- | --- |
| `SetPingProps` | Turns automatic pings on or off. |
| `SetPingFrequency` | Sets the time between automatic pings. |
| `SetShowPropsRemaining` | Sets whether the number of remaining props is shown. |
| `SetShowPropPingCooldown` | Sets whether the ping cooldown is shown. |
| `PingPlayerProps` | Pings every player hiding as a prop. |
| `PingPlayerProp` | Pings the person if they are a prop. |
| `IsPlayerProp` | Succeeds if the person is hiding as a prop. |
