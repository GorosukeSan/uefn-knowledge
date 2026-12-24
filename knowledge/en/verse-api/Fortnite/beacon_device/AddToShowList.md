# beacon_device.AddToShowList

> Summary: Adds the specified `agent` to a list of `agent`s that the Beacon will be shown to. This list of `agent`s is maintained separately from the Team Visibility set of `agent`s.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Adds the specified `agent` to a list of `agent`s that the Beacon will be shown to. This list of `agent`s is maintained separately from the Team Visibility set of `agent`s.
AddToShowList<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `AddToShowList(P) → RemoveFromShowList(P) → AddToShowList → RemoveAllFromShowList → Disable → Enable` → `no error`
<!-- CHK:BEGIN -->
- v44.00: `Enable / Disable of beacon, map_indicator, hud_controller, barrier, radio and signal_remote twice each, and add to / remove from the list called in succession (does a runtime error occur?)` → `all called`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# Adds `Agent` to the list of `agent`s the beacon is shown to.
addtoshowlist_example := class(creative_device):
    @editable
    Target:beacon_device = beacon_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.AddToShowList(Agent)
```
