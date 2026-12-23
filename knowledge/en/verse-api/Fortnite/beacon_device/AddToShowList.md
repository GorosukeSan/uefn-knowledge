# beacon_device.AddToShowList

> Summary: Adds the specified `agent` to a list of `agent`s that the Beacon will be shown to. This list of `agent`s is maintained separately from the Team Visibility set of `agent`s.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Adds the specified `agent` to a list of `agent`s that the Beacon will be shown to. This list of `agent`s is maintained separately from the Team Visibility set of `agent`s.
AddToShowList<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `AddToShowList(P) → RemoveFromShowList(P) → AddToShowList → RemoveAllFromShowList → Disable → Enable` → `no error`
<!-- CHK:BEGIN -->
- Partially verified (v44.00, in the editor): `Enable / Disable of beacon, map_indicator, hud_controller, barrier, radio and signal_remote twice each, and add to / remove from the list called in succession (does a runtime error occur?)` → `all called`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# Beacon を表示する `agent` のリストに `Agent` を追加する。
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
