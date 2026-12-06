# post_process_device

> Summary: Used to apply Post Process Effects to players through the creative device rather than a Post Process Volume.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Used to apply Post Process Effects to players through the creative device rather than a Post Process Volume.
post_process_device<public> := class<concrete><final>(creative_device_base):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `BlendingInCompleteEvent` | `BlendingInCompleteEvent<public>:listenable(?agent) = external {}` | Signaled when a blend in event has finished. Sends the `agent` that used this device. |
| `BlendingOutCompleteEvent` | `BlendingOutCompleteEvent<public>:listenable(?agent) = external {}` | Signaled when a blend out event has finished. Sends the `agent` that used this device. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enables this device only for the instigating `Agent`. |
| [Disable](Disable.md) | Disables this device only for the instigating `Agent`. |
| [BlendIn](BlendIn.md) | Starts blending in the post process effect to the set strength only for the instigating `Agent`. |
| [BlendInForAll](BlendInForAll.md) | Starts blending in the post process effect to the set strength for all players. |
| [BlendOut](BlendOut.md) | Starts blending out the post process effect to 0 strength only for the instigating `Agent`. |
| [BlendOutForAll](BlendOutForAll.md) | Starts blending out the post process effect to 0 strength for all players. |
| [Reset](Reset.md) | Resets to the starting strength, ending any ongoing blending only for the instigating `Agent`. |
| [ResetForAll](ResetForAll.md) | Resets to the starting strength, ending any ongoing blending for all players. |
