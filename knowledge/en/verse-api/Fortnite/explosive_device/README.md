# explosive_device

> Summary: Hazard which deals damage in a radius around it when destroyed or triggered.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Hazard which deals damage in a radius around it when destroyed or triggered.
explosive_device<public> := class<concrete><final>(creative_device_base):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `ExplodedEvent` | `ExplodedEvent<public>:listenable(agent) = external {}` | Signaled when this device explodes. Sends the `agent` that caused the explosion. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Show](Show.md) | Shows this device in the world. |
| [Hide](Hide.md) | Hides this device from the world. |
| [Reset](Reset.md) | Resets this device. |
| [Explode](Explode.md) | Triggers this device to explode. Passes `Agent` as the instigator of the resulting `ExplodedEvent`. |
