# guard_spawner_visibility_range_restriction

> Summary: Used with `guard_spawner_device.VisibilityRangeRestriction` to define how the guard uses `guard_spawner_device.VisibilityRange`
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Used with `guard_spawner_device.VisibilityRangeRestriction` to define how the guard uses `guard_spawner_device.VisibilityRange`
guard_spawner_visibility_range_restriction<public> := enum<open>:
```

## Values
```verse
OnlyWhenUnaware  # The NPC only uses its `VisibilityRange` when it does not have a target. Otherwise, the guard has an infinite range.
Always  # The NPC uses its `VisibilityRange` both when it is unaware and when it has a target.
```
