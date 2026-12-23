# map_controller_device.SetCaptureBoxSize

> Summary: Sets the *Capture Box Size* (in meters). *Capture Box Size* refers to the length and width of the area used for both the map capture image as well as the activation trigger. Value is clamped between `25.0` and `2500.0` meters.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the *Capture Box Size* (in meters).
# *Capture Box Size* refers to the length and width of the area used for both the map capture image as well as the activation trigger.
# Value is clamped between `25.0` and `2500.0` meters.
SetCaptureBoxSize<public>(Size:float):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->
- Partially verified (v44.00, in the editor): `(Taken again with a placed device) GetCaptureBoxSize → Set(5000), (-10), (0) → read back → restore → Activate(P) → Deactivate(P) → Disable → Enable` → `default=51.200000 set5000=2500.000000 setNeg=25.000000 set0=25.000000`

## Notes
- The value is clamped to the range `25.0` to `2500.0` meters.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

setcaptureboxsize_example := class(creative_device):
    @editable
    Device:map_controller_device = map_controller_device{}

    OnBegin<override>()<suspends>:void =
        # 25〜2500 m の範囲に丸められる。
        Device.SetCaptureBoxSize(500.0)
```
