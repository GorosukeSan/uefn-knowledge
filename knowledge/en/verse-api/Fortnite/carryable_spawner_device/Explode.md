# carryable_spawner_device.Explode

> Summary: Explode the carryable, if it exists.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Explode the carryable, if it exists.
Explode<public>():void = external {}

# Explode the carryable, if it exists.
# Assigns the provided `agent` as the explosion instigator.
Explode<public>(Agent:agent):void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `Spawn → 0.5 s → Explode → 1 s → ExplodeEvent, IsSpawned` → `ev=explode spawned=0`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# Explodes the carryable if it exists. There is also an overload that takes an `Agent`.
explode_example := class(creative_device):
    @editable
    Target:carryable_spawner_device = carryable_spawner_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Explode()
```
