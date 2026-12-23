# collectible_object_device

> Summary: Used to place a collectible item into the world.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Used to place a collectible item into the world.
collectible_object_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when the collectible item is collected.
    # Sends the `agent` that collected the item.
    CollectedEvent<public>:listenable(agent) = external {}

    # Makes the collectible visible.
    Show<public>():void = external {}

    # Makes the collectible invisible.
    Hide<public>():void = external {}

    # Immediately respawns the object for the instigating agent.
    # This will be affected by the option *Consume If Collected By*.
    (/Fortnite.com/Devices/collectible_object_device:)Respawn<public>(Agent:agent):void = external {}

    # Immediately respawns the object for all agents.
    RespawnForAll<public>():void = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `CollectedEvent` | `CollectedEvent<public>:listenable(agent) = external {}` | Signaled when the collectible item is collected. Sends the `agent` that collected the item. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Show](Show.md) | Makes the collectible visible. |
| [Hide](Hide.md) | Makes the collectible invisible. |
| [Respawn](Respawn.md) | Immediately respawns the object for the instigating agent. This will be affected by the option *Consume If Collected By* |
| [RespawnForAll](RespawnForAll.md) | Immediately respawns the object for all agents. |

## Behavior in the editor
<!-- CHK:BEGIN -->
