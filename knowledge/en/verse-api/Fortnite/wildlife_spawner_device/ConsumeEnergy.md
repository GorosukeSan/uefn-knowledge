# wildlife_spawner_device.ConsumeEnergy

> Summary: Consumes energy from wildlife belonging to `Agent` by *Energy Consume Amount*.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Consumes energy from wildlife belonging to `Agent` by *Energy Consume Amount*.
ConsumeEnergy<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `Spawn → ConsumeEnergy(P) (not riding)` → `no error`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

consumeenergy_example := class(creative_device):
    @editable
    Device:wildlife_spawner_device = wildlife_spawner_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # 押した人が乗っている動物のエネルギーを減らす。
        Device.ConsumeEnergy(Agent)
```
