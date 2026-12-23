# switch_device.SetState

> Summary: Sets the state of the switch to a specific value for a specific `Agent`. Use when the device has *Store State Per Player* set to *Yes*.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the state of the switch to a specific value for a specific `Agent`.
# Use when the device has *Store State Per Player* set to *Yes*.
SetState<public>(Agent:agent, State:logic):void = external {}

# Sets the state of the switch to a specific value.
# Use when the device has *Store State Per Player* set to *No*.
SetState<public>(State:logic):void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetState(true / false) → GetCurrentState[]、SetState(P, true)` → `setTrue=on setFalse=off agentTrue(agent/global)=on/on`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

setstate_example := class(creative_device):
    @editable
    Device:switch_device = switch_device{}

    OnBegin<override>()<suspends>:void =
        Device.SetState(true)
```
