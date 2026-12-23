# day_night_cycle_mode

> 要約: `day_sequence_device.DayNightCycleMode` で、デバイスが昼夜サイクルの時刻をどう制御するかを決める列挙型。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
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

- `@available {MinUploadedAtFNVersion := 4310}`（v43.10 以降にアップロードしたプロジェクトで使える）
