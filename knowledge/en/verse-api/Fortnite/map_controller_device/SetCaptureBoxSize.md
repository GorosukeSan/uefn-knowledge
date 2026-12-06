# map_controller_device.SetCaptureBoxSize

> Summary: Sets the *Capture Box Size* (in meters). *Capture Box Size* refers to the length and width of the area used for both the map capture image as well as the activation trigger. Value is clamped between `25.0` and `2500.0` meters.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the *Capture Box Size* (in meters).
# *Capture Box Size* refers to the length and width of the area used for both the map capture image as well as the activation trigger.
# Value is clamped between `25.0` and `2500.0` meters.
SetCaptureBoxSize<public>(Size:float):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Notes
- The value is clamped to the range `25.0` to `2500.0` meters.
