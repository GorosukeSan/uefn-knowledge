# prop_o_matic_manager_device

> Summary: Allows customization of the Prop-o-Matic weapon functions and how the game reacts to players using it.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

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
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `BeginEnteringDisguiseEvent` | `BeginEnteringDisguiseEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` begins entering a disguise. Sends the `agent` that began entering the disguise. |
| `FinishEnteringDisguiseEvent` | `FinishEnteringDisguiseEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` finishes entering a disguise. Sends the `agent` that finished entering the disguise. |
| `ExitingDisguiseEvent` | `ExitingDisguiseEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` exits a disguise. Sends the `agent` that exited the disguise. |
| `PingPlayerPropEvent` | `PingPlayerPropEvent<public>:listenable(agent) = external {}` | Signaled when a player prop has been pinged. Sends the `agent` that was pinged. |
| `PingAllPlayerPropsEvent` | `PingAllPlayerPropsEvent<public>:listenable(tuple()) = external {}` | Signaled when all player props have been pinged. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [SetPingProps](SetPingProps.md) | Toggle Pinging props on/off. |
| [SetPingFrequency](SetPingFrequency.md) | Adjust the ping time. |
| [SetShowPropsRemaining](SetShowPropsRemaining.md) | Toggle showing the props remaining on the UI. |
| [SetShowPropPingCooldown](SetShowPropPingCooldown.md) | Toggle showing the prop ping cooldown. |
| [PingPlayerProps](PingPlayerProps.md) | Manually ping all players that are currently hiding as props. |
| [PingPlayerProp](PingPlayerProp.md) | Manually ping a specific player if they are currently a prop. |
| [IsPlayerProp](IsPlayerProp.md) | Returns whether a player is currently hiding or not. |

## Behavior in the editor
<!-- CHK:BEGIN -->
