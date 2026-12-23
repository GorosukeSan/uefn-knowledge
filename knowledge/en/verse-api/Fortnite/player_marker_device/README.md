# player_marker_device

> Summary: Used to mark an `agent`'s position on the minimap and configure the information shown for marked `agent`s.  Example configuration options: * Health and shield bars for marked players. * Distance to a marked player.  Example marker appearance options: * Customized text label displayed on marked players. * Alternative minimap icon and icon color.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Used to mark an `agent`'s position on the minimap and configure the information shown for marked `agent`s.
# 
# Example configuration options:
# * Health and shield bars for marked players.
# * Distance to a marked player.
# 
# Example marker appearance options:
# * Customized text label displayed on marked players.
# * Alternative minimap icon and icon color.
player_marker_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when the first item type monitored on marked agents has changed.
    # Sends the marked `agent`.
    FirstItemValueChangedEvent<public>:listenable(agent) = external {}

    # Signaled when the second item type monitored on marked agents has changed.
    # Sends the marked `agent`.
    SecondItemValueChangedEvent<public>:listenable(agent) = external {}

    # Signaled when a marked `agent` meets the quantity condition for the first monitored item type (e.g. Fewer Than, Equal To, More Than X).
    # Sends the marked `agent`.
    FirstItemValueReachedEvent<public>:listenable(agent) = external {}

    # Signaled when a marked `agent` meets the quantity condition for the second monitored item type (e.g. Fewer Than, Equal To, More Than X).
    # Sends the marked `agent`.
    SecondItemValueReachedEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Attaches a marker to `Agent`.
    Attach<public>(Agent:agent):void = external {}

    # Detaches a marker from `Agent`.
    Detach<public>(Agent:agent):void = external {}

    # Detaches markers from all marked `agent`s.
    DetachFromAll<public>():void = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `FirstItemValueChangedEvent` | `FirstItemValueChangedEvent<public>:listenable(agent) = external {}` | Signaled when the first item type monitored on marked agents has changed. Sends the marked `agent`. |
| `SecondItemValueChangedEvent` | `SecondItemValueChangedEvent<public>:listenable(agent) = external {}` | Signaled when the second item type monitored on marked agents has changed. Sends the marked `agent`. |
| `FirstItemValueReachedEvent` | `FirstItemValueReachedEvent<public>:listenable(agent) = external {}` | Signaled when a marked `agent` meets the quantity condition for the first monitored item type (e.g. Fewer Than, Equal To, More Than X). Sends the marked `agent` |
| `SecondItemValueReachedEvent` | `SecondItemValueReachedEvent<public>:listenable(agent) = external {}` | Signaled when a marked `agent` meets the quantity condition for the second monitored item type (e.g. Fewer Than, Equal To, More Than X). Sends the marked `agent |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [Attach](Attach.md) | Attaches a marker to `Agent`. |
| [Detach](Detach.md) | Detaches a marker from `Agent`. |
| [DetachFromAll](DetachFromAll.md) | Detaches markers from all marked `agent`s. |

## Behavior in the editor
<!-- CHK:BEGIN -->
