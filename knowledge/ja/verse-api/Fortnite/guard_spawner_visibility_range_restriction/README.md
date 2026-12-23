# guard_spawner_visibility_range_restriction

> 要約: `guard_spawner_device.VisibilityRangeRestriction` で、ガードが `VisibilityRange` をどう使うかを決める列挙型。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used with `guard_spawner_device.VisibilityRangeRestriction` to define how the guard uses `guard_spawner_device.VisibilityRange`
guard_spawner_visibility_range_restriction<public> := enum<open>:
    # The NPC only uses its `VisibilityRange` when it does not have a target. Otherwise, the guard has an infinite range.
    OnlyWhenUnaware
    # The NPC uses its `VisibilityRange` both when it is unaware and when it has a target.
    Always
```
