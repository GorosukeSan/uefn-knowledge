# guard_spawner_device.Hire

> Summary: Hires guards to `Instigator`'s team.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Hires guards to `Instigator`'s team.
Hire<public>(Instigator:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `Spawn → SetGuardsHireable → subscribe to HiredEvent and Hire(P)` → `hiredEvents=1 agents=1`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# Makes the agent hire a spawned guard (HiredEvent).
hire_example := class(creative_device):
    @editable
    Target:guard_spawner_device = guard_spawner_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Hire(Agent)
```
