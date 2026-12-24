# wildlife_spawner_device.Despawn

> Summary: Despawns wildlife. `Agent` is marked as the one who eliminated the wildlife.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Despawns wildlife. `Agent` is marked as the one who eliminated the wildlife.
Despawn<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `Spawn → subscribe to EliminatedEvent and Despawn(P)` → `byPlayer agents=1->0 eliminatedEvents=1`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

despawn_example := class(creative_device):
    @editable
    Device:wildlife_spawner_device = wildlife_spawner_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # Removes the animals as if whoever pressed it had eliminated them.
        Device.Despawn(Agent)
```
