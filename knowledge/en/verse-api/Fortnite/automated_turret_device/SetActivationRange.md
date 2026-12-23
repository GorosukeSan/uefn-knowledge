# automated_turret_device.SetActivationRange

> Summary: Sets the range in meters at which the turret will activate to `Range`. This is clamped between `2.0` and `100.0` meters.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the range in meters at which the turret will activate to `Range`.
# This is clamped between `2.0` and `100.0` meters.
SetActivationRange<public>(Range:float):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetActivationRange(5) → (30)` → `no error`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 動き出す距離（m、2〜100 に丸める）を設定する。
setactivationrange_example := class(creative_device):
    @editable
    Target:automated_turret_device = automated_turret_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.SetActivationRange(2000.0)
```
