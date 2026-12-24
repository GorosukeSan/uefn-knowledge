# guard_spawner_device.DismissAllHiredGuards

> Summary: Dismisses all hired guards.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Dismisses all hired guards.
DismissAllHiredGuards<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `Spawn → Hire(P) → subscribe to DismissedEvent and DismissAllHiredGuards` → `dismissedEvents=1 agents=1`
<!-- CHK:BEGIN -->

## Notes
- The GetAgents count stayed at 1 even after the agent was dismissed.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# Dismisses all hired guards.
dismissallhiredguards_example := class(creative_device):
    @editable
    Target:guard_spawner_device = guard_spawner_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.DismissAllHiredGuards()
```
