# player_counter_device.Unregister

> Summary: Removes the player from the registered player list. *Track Registered Players* determines how registered players are counted.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Removes the player from the registered player list.
# *Track Registered Players* determines how registered players are counted.
Unregister<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `Register(P) → subscribe to RemovedEvent and Unregister(P)` → `removedEvents=1 count=0 isCounted=false`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

unregister_example := class(creative_device):
    @editable
    Device:player_counter_device = player_counter_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # Removes whoever pressed it from the count.
        Device.Unregister(Agent)
```
