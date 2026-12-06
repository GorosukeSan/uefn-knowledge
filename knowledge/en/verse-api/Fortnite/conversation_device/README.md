# conversation_device

> Summary: Used to set and trigger conversations made via the Conversation Graph. The conversation triggered is assigned to the device.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Used to set and trigger conversations made via the Conversation Graph. The conversation triggered is assigned to the device.
conversation_device<public> := class<concrete><final>(creative_device_base, enableable):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `OnConversationEvent` | `OnConversationEvent<public>:listenable(tuple(agent, int)) = external {}` | Signaled when a choice node tied to this event is selected by an `agent`. Sends the `agent` that triggered the event, and `EventNumber` is the number specified |
| `EndEvent` | `EndEvent<public>:listenable(agent) = external {}` | Signalled when a conversation has ended. |
| `CancelEvent` | `CancelEvent<public>:listenable(agent) = external {}` | Signalled when a conversation has ended early by EndConversation or EndConversationForAll. |
| `SpeakerName` | `var SpeakerName<public>:message = external {}` | The Speaker Name of the device. When the value is changed, active conversations are not updated. The value of SpeakerName is the default value used when initiat |
| `ShowNameWhenNearby` | `var ShowNameWhenNearby<public>:logic = external {}` | Whether the device will show the Speaker when nearby. |
| `ShowIndicatorBubble` | `var ShowIndicatorBubble<public>:logic = external {}` | whether the device will show the Indicator Bubble when nearby. |
| `IndicatorBubbleRange` | `var IndicatorBubbleRange<public>:float = external {}` | The range that the Indicator Bubble will be seen at. Clamps to range[0, 25]. |
| `ShowConversationTextInWorldSpace` | `var ShowConversationTextInWorldSpace<public>:logic = external {}` | Whether the device will show conversation text in worldspace when using the Radial UI type. |
| `AllowedConversationCount` | `var AllowedConversationCount<public>:int = external {}` | Sets the number of conversations allowed at once with the device. This will not make any conversations exit if there are more current conversations than allowed |
| `CharactersPerSecond` | `var CharactersPerSecond<public>:?float = external {}` | The constant rate that characters are revealed over the course of a second when a Speech node activates. The exact characters in the respective speech node are |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enables this device. An enabled conversation device will listen for inputs and trigger conversations. |
| [Disable](Disable.md) | Disables this device. A disabled conversation device will not listen for inputs and trigger conversations. |
| [IsEnabled](IsEnabled.md) | Check if the device is enabled. |
| [InitiateConversation](InitiateConversation.md) | Begins the assigned conversation with the `agent`. The conversation will not start if the device or the `agent` are othe |
| [IsAgentInConversation](IsAgentInConversation.md) | Check if an `agent` is in an active conversation. |
| [CanInitiateConversation](CanInitiateConversation.md) | Check if an `agent` can initiate a conversation. |
| [EndConversation](EndConversation.md) | Ends the assigned conversation with the `agent`. |
| [EndConversationForAll](EndConversationForAll.md) | Ends all active conversations with this device. |
| [ShowConversation](ShowConversation.md) | Show the conversation UI for an 'agent'. This will work with Box and Custom UI. |
| [HideConversation](HideConversation.md) | Hide the conversation UI for an 'agent'. Responses cannot be selected while the UI is hidden. This will work with Box an |
| [GetActiveConversationsCount](GetActiveConversationsCount.md) | Returns the count of currently-active conversations with this device. |
