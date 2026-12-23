# conditional_button_device.Toggle

> Summary: Toggles the conditional button state. `Agent` is used as the instigator of the action.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Toggles the conditional button state. `Agent` is used as the instigator of the action.
Toggle<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `Toggle(P) → number of ActivatedEvent / NotEnoughItemsEvent` → `activated=0 notEnough=0`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# ボタンの状態を入れ替える。
toggle_example := class(creative_device):
    @editable
    Target:conditional_button_device = conditional_button_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Toggle(Agent)
```
