# input_trigger_device.Unregister

> Summary: Removes `Agent` from the registered player list. *Registered Player Behavior* determines whether registered players meet the device requirements.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Removes `Agent` from the registered player list.
# *Registered Player Behavior* determines whether registered players meet the device requirements.
Unregister<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `IsHeld(P) → Register(P) → IsHeld → Unregister → UnregisterAll → Disable → Enable (no input)` → `held0=0 afterRegister=0`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# Removes `Agent` from the list of registered players.
unregister_example := class(creative_device):
    @editable
    Target:input_trigger_device = input_trigger_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Unregister(Agent)
```
