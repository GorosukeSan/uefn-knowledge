# day_night_cycle_mode

> Summary: How a [day_sequence_device](../day_sequence_device/README.md) decides the time of day.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Set it as `DayNightCycleMode`. Choose by whether time stands still or runs, and whether you pick the time or leave it to chance.

| Value | Time of day | `DayNightCycleTime` |
| --- | --- | --- |
| `Default` | Not changed | Not used |
| `FixedTime` | Stays at the time you set | Used |
| `StartAtSpecifiedTime` | Set when the device is enabled, then runs on | Used |
| `RandomFixedTime` | Stays at a random time | Not used |
| `RandomStartTime` | Runs on from a random time | Not used |
| `LocalFixedTime` | Only this device's look uses the time you set. The island's time does not change | Used |

## How to use it
```verse
# Stop at 10 p.m.
set Sky.DayNightCycleMode = day_night_cycle_mode.FixedTime
set Sky.DayNightCycleTime = 22.0
```

To move time little by little, as in a sunset, keep `FixedTime` and keep changing `DayNightCycleTime`. A complete example is in [day_sequence_device](../day_sequence_device/README.md).

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4310}
# Used with `day_sequence_device.DayNightCycleMode` to define how the device controls the day/night cycle time.
day_night_cycle_mode<public> := enum<open>:
    # Makes no changes to the day/night cycle time.
    Default
    # Forces the day/night cycle to stay fixed at `DayNightCycleTime`.
    FixedTime
    # Sets the day/night cycle to `DayNightCycleTime` when the device is enabled, then lets it continue.
    StartAtSpecifiedTime
    # Uses a random, fixed time for the day/night cycle.
    RandomFixedTime
    # Starts the day/night cycle at a random time, then lets it continue.
    RandomStartTime
    # Applies a time warp local to this device's sequence. Does not affect the global time.
    LocalFixedTime
```

- `@available {MinUploadedAtFNVersion := 4310}` (usable in projects uploaded with v43.10 or later)

## Related
- [day_sequence_device](../day_sequence_device/README.md)
- [day_sequence_blend_mode](../day_sequence_blend_mode/README.md)
