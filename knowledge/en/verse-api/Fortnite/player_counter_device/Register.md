# player_counter_device.Register

> Summary: Adds the player to the registered player list. *Track Registered Players* determines how registered players are counted.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Adds the player to the registered player list.
# *Track Registered Players* determines how registered players are counted.
Register<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `UnregisterAll → subscribe to CountedEvent and Register(P)` → `countedEvents=0 count=1 isCounted=true`
- v44.00: `Register the same player twice and see how it relates to RemovedEvent on the Unregister side` → `afterDoubleRegister count=1 countedEvents=0 | afterUnregister count=0 removedEvents=1`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

register_example := class(creative_device):
    @editable
    Device:player_counter_device = player_counter_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # Includes whoever pressed it in the count.
        Device.Register(Agent)
```
