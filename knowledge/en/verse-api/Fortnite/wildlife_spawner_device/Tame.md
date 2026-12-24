# wildlife_spawner_device.Tame

> Summary: Tames wildlife, making them AI partners of `Agent`.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Tames wildlife, making them AI partners of `Agent`.
Tame<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `Spawn → subscribe to TamedEvent and Tame(P)` → `tamedEvents=1`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

tame_example := class(creative_device):
    @editable
    Device:wildlife_spawner_device = wildlife_spawner_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # Makes it a companion of whoever pressed it.
        Device.Tame(Agent)
```
