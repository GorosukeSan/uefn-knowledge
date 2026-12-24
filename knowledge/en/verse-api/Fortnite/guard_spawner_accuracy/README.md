# guard_spawner_accuracy

> Summary: Chooses how often a guard's shots hit. Set it on `Accuracy` of a `guard_spawner_device`.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## What the values mean
| Value | How the guard shoots |
| --- | --- |
| `Low` | Misses most shots |
| `Moderate` | Hits now and then |
| `High` | Hits consistently |
| `VeryHigh` | Hits with most shots |

This is the same setting as *Accuracy* in the Details panel, which is Moderate by default.

## How to use it
It changes the difficulty without touching health, so it works well for adjusting to the number of players or to progress. It applies to guards spawned from then on. Guards that are already out keep their aim, so always set it before spawning.

```verse
# Choose how well the next guards shoot, based on the number of players
SetGuardAccuracy(Spawner:guard_spawner_device, PlayerCount:int):void =
    set Spawner.Accuracy =
        if (PlayerCount <= 1):
            guard_spawner_accuracy.Low
        else if (PlayerCount <= 4):
            guard_spawner_accuracy.Moderate
        else:
            guard_spawner_accuracy.High
```

This is an `enum<open>`, which may gain values later, so include a `_ =>` branch when you use `case`.

The full sample on [guard_spawner_device](../guard_spawner_device/README.md) spawns a guard and sends it after a player.

## Declaration
```verse
# Used with `guard_spawner_device.Accuracy` to define how accurate the NPC is when it fires at targets.
guard_spawner_accuracy<public> := enum<open>:
    # Not accurate, missing most shots fired.
    Low
    # Somewhat accurate, hitting targets occasionally.
    Moderate
    # Fairly accurate, hitting targets consistently.
    High
    # Very accurate, hitting most shots fired.
    VeryHigh
```

## Related
- [guard_spawner_device](../guard_spawner_device/README.md)
- [guard_spawner_visibility_range_restriction](../guard_spawner_visibility_range_restriction/README.md)
