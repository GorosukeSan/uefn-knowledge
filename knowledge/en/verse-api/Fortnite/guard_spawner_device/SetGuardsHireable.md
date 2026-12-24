# guard_spawner_device.SetGuardsHireable

> Summary: Allows guards to be hired.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Allows guards to be hired.
SetGuardsHireable<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `SetGuardsHireable → CanBeHired` → `canBeHired false->false`
<!-- CHK:BEGIN -->

## Notes
- CanBeHired stayed false even after SetGuardsHireable, but Hire(P) fired HiredEvent once.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# Makes guards hireable.
setguardshireable_example := class(creative_device):
    @editable
    Target:guard_spawner_device = guard_spawner_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.SetGuardsHireable()
```
