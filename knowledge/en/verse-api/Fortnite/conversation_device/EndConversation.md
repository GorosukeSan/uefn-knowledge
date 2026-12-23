# conversation_device.EndConversation

> Summary: Ends the assigned conversation with the `agent`.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Ends the assigned conversation with the `agent`.
EndConversation<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# `Agent` との割り当て済みの会話を終了する。
endconversation_example := class(creative_device):
    @editable
    Target:conversation_device = conversation_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.EndConversation(Agent)
```
