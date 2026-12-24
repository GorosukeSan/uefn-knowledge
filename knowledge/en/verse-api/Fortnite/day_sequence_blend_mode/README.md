# day_sequence_blend_mode

> Summary: How the effect of a [day_sequence_device](../day_sequence_device/README.md) blends at the edge of its volume.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Set it as `BlendMode`. It is only used while `IsVolumeEnabled` is `true`.

| Value | How it blends | Good for |
| --- | --- | --- |
| `Global` | Always at full strength | When the strength should not depend on the place |
| `Volume` | Strength follows the distance from the edge, over `BlendDistance` | A forest that gets darker the deeper you go |
| `Time` | Changes at a fixed rate after crossing the edge, over `BlendTime` | A cave that goes dark 2 seconds after you enter |

## How to use it
```verse
# Takes 2 seconds to change after entering
set Sky.IsVolumeEnabled = true
set Sky.BlendMode = day_sequence_blend_mode.Time
set Sky.BlendTime = 2.0
```

## Behavior and notes
- With `Volume`, standing still at the edge leaves the look halfway. With `Time`, it finishes changing even if the player stands still.
- `BlendTime` is used with `Volume` too. `BlendDistance` is used only with `Volume`.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4310}
# Used with `day_sequence_device.BlendMode` to define how the device blends its settings when `IsVolumeEnabled` is `true`.
day_sequence_blend_mode<public> := enum<open>:
    # Blend weight is always `1.0`.
    Global
    # Blend weight moves between `0.0` and `1.0` according to how far the blend target is from the volume boundary.
    Volume
    # Blend weight moves between `0.0` and `1.0` at a fixed rate after the blend target crosses the volume boundary.
    Time
```

- `@available {MinUploadedAtFNVersion := 4310}` (usable in projects uploaded with v43.10 or later)

## Related
- [day_sequence_device](../day_sequence_device/README.md)
- [day_night_cycle_mode](../day_night_cycle_mode/README.md)
