# conversation_device.CanInitiateConversation

> Summary: Check if an `agent` can initiate a conversation.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Check if an `agent` can initiate a conversation.
CanInitiateConversation<public>(Agent:agent)<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# `Agent` が会話を開始できるか確認する。開始できなければ失敗する（`<decides>`）。
caninitiateconversation_example := class(creative_device):
    @editable
    Target:conversation_device = conversation_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Target.CanInitiateConversation[Agent]):
            Print("CanInitiateConversation が成功した")
        else:
            Print("CanInitiateConversation が失敗した")
```
