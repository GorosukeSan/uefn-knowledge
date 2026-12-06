# collectible_object_device

> Summary: Used to place a collectible item into the world.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Used to place a collectible item into the world.
collectible_object_device<public> := class<concrete><final>(creative_device_base):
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
