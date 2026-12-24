# capture_area_device.IsInArea

> Summary: Is true when `Agent` is in the Capture Area.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Is true when `Agent` is in the Capture Area.
IsInArea<public>(Agent:agent)<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- v44.00: `IsInArea[P] (the player is outside the area)` → `inArea=false` (the player was far from the device; moved next to it and taken again)
<!-- CHK:BEGIN -->

## Notes
- `TeleportTo` to exactly the floor height at the center of the area failed. Shifting it up by 150 succeeded. When using it to test, send the target a little higher.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# Succeeds if the agent is inside the area.
isinarea_example := class(creative_device):
    @editable
    Target:capture_area_device = capture_area_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Target.IsInArea[Agent]):
            Print("IsInArea succeeded")
        else:
            Print("IsInArea failed")
```
