# map_indicator_device.ActivateObjectivePulse

> Summary: Activates an objective pulse at `Agent`'s location pointing toward this device.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Activates an objective pulse at `Agent`'s location pointing toward this device.
ActivateObjectivePulse<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `ActivateObjectivePulse(P) → 0.3 seconds → DeactivateObjectivePulse(P) → Disable → Enable` → `no error`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

activateobjectivepulse_example := class(creative_device):
    @editable
    Device:map_indicator_device = map_indicator_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # 押した人の位置から、このデバイスを指すパルスを出す。
        Device.ActivateObjectivePulse(Agent)
```
