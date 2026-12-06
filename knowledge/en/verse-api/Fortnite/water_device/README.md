# water_device

> Summary: Used to create and manipulate volumes of water where players can swim, fish, or drive boats.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Used to create and manipulate volumes of water where players can swim, fish, or drive boats.
water_device<public> := class<concrete><final>(creative_device_base):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `AgentEntersWaterEvent` | `AgentEntersWaterEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` enters the water. Sends `agent` that entered the water. |
| `AgentExitsWaterEvent` | `AgentExitsWaterEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` exits the water. Sends `agent` that exited the water. |
| `VerticalFillingCompletedEvent` | `VerticalFillingCompletedEvent<public>:listenable(tuple()) = external {}` | Signals when the volume is filled to the water level set in the *Default Vertical Water Percentage* option. |
| `VerticalEmptyingCompletedEvent` | `VerticalEmptyingCompletedEvent<public>:listenable(tuple()) = external {}` | Signals when the water volume is completely empty. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [Reset](Reset.md) | Resets the water level in the volume to the value set in the *Default Vertical Water Percentage* option. |
| [BeginVerticalEmptying](BeginVerticalEmptying.md) | Starts vertically emptying the water in the volume. |
| [BeginVerticalFilling](BeginVerticalFilling.md) | Starts vertically filling the water in the volume. |
| [StopVerticalMovement](StopVerticalMovement.md) | Stops filling or emptying the volume. |
| [ResumeVerticalMovement](ResumeVerticalMovement.md) | Resumes either filling or emptying the volume. |
