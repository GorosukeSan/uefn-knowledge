# conversation_device

> Summary: Runs a conversation built in the conversation graph and tells Verse which choice was selected.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it for a villager who offers a quest or a story that branches by choice. The lines and branches are made in a conversation graph in the Content Browser, and Verse handles what happens after a choice. If you only need to know that someone talked to a character, [character_device](../character_device/README.md) is enough.

## How to use it
Place a Conversation Event node after a choice in the graph and give it a number. That number arrives in `OnConversationEvent`. Here, 1 grants the quest item and 2 opens the village gate.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

quest_villager_device := class(creative_device):

    @editable
    Villager:conversation_device = conversation_device{}

    @editable
    QuestItem:item_granter_device = item_granter_device{}

    @editable
    VillageGate:barrier_device = barrier_device{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        # Let several people talk at once
        set Villager.AllowedConversationCount = 16
        set Subscriptions = array{Villager.OnConversationEvent.Subscribe(OnChoice)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    # The numbers match the Conversation Event nodes
    OnChoice(Agent:agent, EventNumber:int):void =
        case (EventNumber):
            1 => QuestItem.GrantItem(Agent)
            2 => VillageGate.Disable()
            _ => {}
```

How to build the graph and what often goes wrong at first is in the [classic device notes](../../../uefn/04_Gameplay_Platform/ClassicDeviceBehaviorNotes.md).

### Starting the conversation from code
`InitiateConversation(Agent)` starts it without waiting for an interaction. Nothing happens if the person cannot have a conversation now. To do something else in that case, check `CanInitiateConversation[Agent]` first.

## Behavior and notes
- `AllowedConversationCount` limits how many people can talk at once. It corresponds to *Number of Conversations Allowed* in the Details panel, which is 1 by default. The example raises it to 16. Lowering it does not end conversations already running.
- `EndEvent` arrives when a conversation ends, and `CancelEvent` when it was cut short by `EndConversation` or `EndConversationForAll`.
- *Conversation Type* is *Radial* by default. `HideConversation` and `CharactersPerSecond`, described next, work only with *Box* and *Custom*.
- `HideConversation` hides the screen without ending the conversation. Choices cannot be selected while it is hidden.
- `CharactersPerSecond` is how many characters appear per second, from 0.25 to 100. With `false`, the whole text appears at once.
- Changing `SpeakerName` or `CharactersPerSecond` does not affect a running conversation. The next one uses the new value.

## Declaration
```verse
# Used to set and trigger conversations made via the Conversation Graph. The conversation triggered is assigned to the device.
conversation_device<public> := class<concrete><final>(creative_device_base, enableable):
    # Enables this device.
    # An enabled conversation device will listen for inputs and trigger conversations.
    Enable<override>():void = external {}

    # Disables this device.
    # A disabled conversation device will not listen for inputs and trigger conversations.
    Disable<override>():void = external {}

    # Check if the device is enabled.
    IsEnabled<override>()<transacts><decides>:void = external {}

    # Begins the assigned conversation with the `agent`.
    # The conversation will not start if the device or the `agent` are otherwise incapable of having a conversation.
    InitiateConversation<public>(Agent:agent):void = external {}

    # Check if an `agent` is in an active conversation.
    IsAgentInConversation<public>(Agent:agent)<transacts><decides>:void = external {}

    # Check if an `agent` can initiate a conversation.
    CanInitiateConversation<public>(Agent:agent)<transacts><decides>:void = external {}

    # Ends the assigned conversation with the `agent`.
    EndConversation<public>(Agent:agent):void = external {}

    # Ends all active conversations with this device.
    EndConversationForAll<public>():void = external {}

    # Show the conversation UI for an 'agent'. This will work with Box and Custom UI.
    ShowConversation<public>(Agent:agent):void = external {}

    # Hide the conversation UI for an 'agent'. Responses cannot be selected while the UI is hidden. This will work with Box and Custom UI.
    HideConversation<public>(Agent:agent):void = external {}

    # Signaled when a choice node tied to this event is selected by an `agent`.
    # Sends the `agent` that triggered the event, and `EventNumber` is the number specified in the Conversation Event node.
    OnConversationEvent<public>:listenable(tuple(agent, int)) = external {}

    # Signalled when a conversation has ended.
    EndEvent<public>:listenable(agent) = external {}

    # Signalled when a conversation has ended early by EndConversation or EndConversationForAll.
    CancelEvent<public>:listenable(agent) = external {}

    # Returns the count of currently-active conversations with this device.
    GetActiveConversationsCount<public>()<transacts>:int = external {}

    # The Speaker Name of the device. When the value is changed, active conversations are not updated.
    # The value of SpeakerName is the default value used when initiating a conversation.
    var SpeakerName<public>:message = external {}

    # Whether the device will show the Speaker when nearby.
    var ShowNameWhenNearby<public>:logic = external {}

    # whether the device will show the Indicator Bubble when nearby.
    var ShowIndicatorBubble<public>:logic = external {}

    # The range that the Indicator Bubble will be seen at. Clamps to range[0, 25].
    var IndicatorBubbleRange<public>:float = external {}

    # Whether the device will show conversation text in worldspace when using the Radial UI type.
    var ShowConversationTextInWorldSpace<public>:logic = external {}

    # Sets the number of conversations allowed at once with the device.
    # This will not make any conversations exit if there are more current conversations than allowed after this call.
    var AllowedConversationCount<public>:int = external {}

    # The constant rate that characters are revealed over the course of a second when a Speech node activates.
    # The exact characters in the respective speech node are revealed and do not combine into glyphs.
    # When the value is changed, active conversations are not updated. Works with the Box and Custom UI.
    # The value of CharactersPerSecond is the default value used when initiating a conversation.
    # CharactersPerSecond will be clamped between 0.25 and 100.0. If set to false all the characters will reveal instantly.
    var CharactersPerSecond<public>:?float = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `OnConversationEvent` | `listenable(tuple(agent, int))` | Sends the person and the event number when a choice tied to a Conversation Event node is selected. |
| `EndEvent` | `listenable(agent)` | Sends the person whose conversation ended. |
| `CancelEvent` | `listenable(agent)` | Sends the person whose conversation was ended early by `EndConversation` or `EndConversationForAll`. |
| `SpeakerName` | `message` | The speaker's name. Used from the next conversation on. |
| `ShowNameWhenNearby` | `logic` | Whether to show the speaker when someone is near. |
| `ShowIndicatorBubble` | `logic` | Whether to show the indicator bubble when someone is near. |
| `IndicatorBubbleRange` | `float` | How far away the bubble is visible (0-25). |
| `ShowConversationTextInWorldSpace` | `logic` | Whether the Radial UI shows the text in the world. |
| `AllowedConversationCount` | `int` | How many conversations can run at once. Lowering it does not end running ones. |
| `CharactersPerSecond` | `?float` | Characters revealed per second (0.25-100). `false` reveals all at once. Works with the Box and Custom UI. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables it, so conversations can start. |
| `Disable` | Disables it, so conversations cannot start. |
| `IsEnabled` | Succeeds if it is enabled. |
| `InitiateConversation` | Starts the conversation with the person. Does nothing if it cannot start. |
| `IsAgentInConversation` | Succeeds if the person is in a conversation. |
| `CanInitiateConversation` | Succeeds if the person can start a conversation. |
| `EndConversation` | Ends the conversation with the person. |
| `EndConversationForAll` | Ends every conversation with this device. |
| `ShowConversation` | Shows the conversation UI. Works with the Box and Custom UI. |
| `HideConversation` | Hides the conversation UI. Choices cannot be selected meanwhile. Works with the Box and Custom UI. |
| `GetActiveConversationsCount` | Returns how many conversations are running. |
