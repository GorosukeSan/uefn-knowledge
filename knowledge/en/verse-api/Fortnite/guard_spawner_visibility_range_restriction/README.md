# guard_spawner_visibility_range_restriction

> Summary: Chooses whether players can escape a guard by getting far enough away after being spotted. Set it on `VisibilityRangeRestriction` of a `guard_spawner_device`.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## What the values mean
It decides when the guard uses `VisibilityRange` (how far it can see, in cm) of the `guard_spawner_device`.

| Value | Without a target | With a target |
| --- | --- | --- |
| `OnlyWhenUnaware` | Sees up to `VisibilityRange` | Sees at any distance |
| `Always` | Sees up to `VisibilityRange` | Sees up to `VisibilityRange` |

In the Details panel this is *Visibility Range Restriction*, which is *Only When Unaware* by default.

## How to use it
Keep the default if being spotted should mean a chase that does not let go. For a stealth game where players hide and slip away, use `Always` together with a shorter range.

```verse
# Guards lose sight of players 15 m away. Call this before spawning
SetUpStealthGuards(Spawner:guard_spawner_device):void =
    set Spawner.VisibilityRange = 1500.0
    set Spawner.VisibilityRangeRestriction = guard_spawner_visibility_range_restriction.Always
```

The setting applies to guards spawned from then on. To change guards that are already out, remove them with `Despawn` and spawn them again.

It only affects sight. A guard can still be alerted by sound from outside the range.

The full sample on [guard_spawner_device](../guard_spawner_device/README.md) spawns a guard.

## Declaration
```verse
# Used with `guard_spawner_device.VisibilityRangeRestriction` to define how the guard uses `guard_spawner_device.VisibilityRange`
guard_spawner_visibility_range_restriction<public> := enum<open>:
    # The NPC only uses its `VisibilityRange` when it does not have a target. Otherwise, the guard has an infinite range.
    OnlyWhenUnaware
    # The NPC uses its `VisibilityRange` both when it is unaware and when it has a target.
    Always
```

## Related
- [guard_spawner_device](../guard_spawner_device/README.md)
- [guard_spawner_accuracy](../guard_spawner_accuracy/README.md)
