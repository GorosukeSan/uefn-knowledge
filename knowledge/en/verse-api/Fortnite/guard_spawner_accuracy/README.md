# guard_spawner_accuracy

> Summary: Used with `guard_spawner_device.Accuracy` to define how accurate the NPC is when it fires at targets.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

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
