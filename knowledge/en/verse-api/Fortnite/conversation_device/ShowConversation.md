# conversation_device.ShowConversation

> Summary: Show the conversation UI for an 'agent'. This will work with Box and Custom UI.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Show the conversation UI for an 'agent'. This will work with Box and Custom UI.
ShowConversation<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# `agent` の会話UIを表示する。Box と Custom UI の両方で動作する。
showconversation_example := class(creative_device):
    @editable
    Target:conversation_device = conversation_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.ShowConversation(Agent)
```
