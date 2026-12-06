# day_night_cycle_mode

> 要約: `day_sequence_device.DayNightCycleMode` で、デバイスが昼夜サイクルの時刻をどう制御するかを決める列挙型。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4310}
# Used with `day_sequence_device.DayNightCycleMode` to define how the device controls the day/night cycle time.
day_night_cycle_mode<public> := enum<open>:
```

- `@available {MinUploadedAtFNVersion := 4310}`（v43.10 以降にアップロードしたプロジェクトで使える）

## 値
```verse
Default  # Makes no changes to the day/night cycle time.
FixedTime  # Forces the day/night cycle to stay fixed at `DayNightCycleTime`.
StartAtSpecifiedTime  # Sets the day/night cycle to `DayNightCycleTime` when the device is enabled, then lets it continue.
RandomFixedTime  # Uses a random, fixed time for the day/night cycle.
RandomStartTime  # Starts the day/night cycle at a random time, then lets it continue.
LocalFixedTime  # Applies a time warp local to this device's sequence. Does not affect the global time.
```
