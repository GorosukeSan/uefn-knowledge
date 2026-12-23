# automated_turret_device.GetTarget

> Summary: Returns the `agent` currently targeted by the device.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the `agent` currently targeted by the device.
GetTarget<public>():?agent = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetTarget()` → `none` (the player was far from the device; moved next to it and taken again)
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 今の標的の agent を返す（いなければ false）。
gettarget_example := class(creative_device):
    @editable
    Target:automated_turret_device = automated_turret_device{}

    OnBegin<override>()<suspends>:void =
        Maybe := Target.GetTarget()
        if (Found := Maybe?):
            Print("GetTarget: agent が取れた")
        else:
            Print("GetTarget: 該当なし")
```
