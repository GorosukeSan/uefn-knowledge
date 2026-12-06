# day_night_cycle_mode

> Summary: Used with `day_sequence_device.DayNightCycleMode` to define how the device controls the day/night cycle time.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4310}
# Used with `day_sequence_device.DayNightCycleMode` to define how the device controls the day/night cycle time.
day_night_cycle_mode<public> := enum<open>:
```

- `@available {MinUploadedAtFNVersion := 4310}` (usable in projects uploaded with v43.10 or later)

## Values
```verse
Default  # Makes no changes to the day/night cycle time.
FixedTime  # Forces the day/night cycle to stay fixed at `DayNightCycleTime`.
StartAtSpecifiedTime  # Sets the day/night cycle to `DayNightCycleTime` when the device is enabled, then lets it continue.
RandomFixedTime  # Uses a random, fixed time for the day/night cycle.
RandomStartTime  # Starts the day/night cycle at a random time, then lets it continue.
LocalFixedTime  # Applies a time warp local to this device's sequence. Does not affect the global time.
```
