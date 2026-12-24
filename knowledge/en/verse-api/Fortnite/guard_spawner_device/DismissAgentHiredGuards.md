# guard_spawner_device.DismissAgentHiredGuards

> Summary: Dismisses all hired guards that were recruited by `Instigator`.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Dismisses all hired guards that were recruited by `Instigator`.
DismissAgentHiredGuards<public>(Instigator:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `Spawn → Hire(P) → subscribe to DismissedEvent and DismissAgentHiredGuards(P)` → `dismissedEvents=1 agents=1`
<!-- CHK:BEGIN -->

## Notes
- The GetAgents count stayed at 1 even after the agent was dismissed.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# Dismisses the guards hired by the agent (DismissedEvent).
dismissagenthiredguards_example := class(creative_device):
    @editable
    Target:guard_spawner_device = guard_spawner_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.DismissAgentHiredGuards(Agent)
```
