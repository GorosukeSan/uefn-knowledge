# guard_spawner_device.Reset

> Summary: Resets the spawn count allowing spawning of a new batch of guards.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Resets the spawn count allowing spawning of a new batch of guards.
(/Fortnite.com/Devices/guard_spawner_device:)Reset<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `Spawn → Reset → number of GetAgents` → `agentsAfterReset=1`
<!-- CHK:BEGIN -->

## Notes
- After Spawn and then Reset, the GetAgents count was still 1.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# Returns the device to its initial state (such as the spawn count).
reset_example := class(creative_device):
    @editable
    Target:guard_spawner_device = guard_spawner_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Reset()
```
