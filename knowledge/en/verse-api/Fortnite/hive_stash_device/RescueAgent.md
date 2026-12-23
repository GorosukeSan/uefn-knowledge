# hive_stash_device.RescueAgent

> Summary: Teleport `Agent` to the hive stash. If `ShouldPlayRescuedAnimation` is `true`, they will play a short animation to get off the hive stash. * If the hive stash is closed, it will burst open first, ignoring a linked spawner. This will not clear a linked spawner. * Has no effect if `Agent` cannot be teleported for any reason, such as not being in the game anymore.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Teleport `Agent` to the hive stash. If `ShouldPlayRescuedAnimation` is `true`, they will play a short animation to get off the hive stash.
# * If the hive stash is closed, it will burst open first, ignoring a linked spawner. This will not clear a linked spawner.
# * Has no effect if `Agent` cannot be teleported for any reason, such as not being in the game anymore.
RescueAgent<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Notes
- Has no effect if `Agent` cannot teleport.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

rescueagent_example := class(creative_device):
    @editable
    Target:hive_stash_device = hive_stash_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.RescueAgent(Agent)
```
