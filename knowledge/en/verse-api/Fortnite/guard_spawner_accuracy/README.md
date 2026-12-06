# guard_spawner_accuracy

> Summary: Used with `guard_spawner_device.Accuracy` to define how accurate the NPC is when it fires at targets.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Used with `guard_spawner_device.Accuracy` to define how accurate the NPC is when it fires at targets.
guard_spawner_accuracy<public> := enum<open>:
```

## Values
```verse
Low  # Not accurate, missing most shots fired.
Moderate  # Somewhat accurate, hitting targets occasionally.
High  # Fairly accurate, hitting targets consistently.
VeryHigh  # Very accurate, hitting most shots fired.
```
