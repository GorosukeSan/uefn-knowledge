# day_night_cycle_mode

> 要約: [day_sequence_device](../day_sequence_device/README.md)が、島の時刻をどう決めるかを表す列挙型です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
`DayNightCycleMode`に入れます。時刻を止めるか進めるか、時刻を自分で決めるかランダムにするかで選びます。

| 値 | 時刻 | `DayNightCycleTime` |
| --- | --- | --- |
| `Default` | 変えない | 使わない |
| `FixedTime` | 決めた時刻で止める | 使う |
| `StartAtSpecifiedTime` | デバイスが有効になったとき決めた時刻にして、そこから進める | 使う |
| `RandomFixedTime` | ランダムな時刻で止める | 使わない |
| `RandomStartTime` | ランダムな時刻から進める | 使わない |
| `LocalFixedTime` | このデバイスの見た目だけを決めた時刻にする。島全体の時刻は変えない | 使う |

## 使い方
```verse
# 夜の22時で止める
set Sky.DayNightCycleMode = day_night_cycle_mode.FixedTime
set Sky.DayNightCycleTime = 22.0
```

日暮れのように時刻を少しずつ進めたい場合は、`FixedTime`のまま`DayNightCycleTime`を書き換えていきます。完全な例は[day_sequence_device](../day_sequence_device/README.md)にあります。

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

## 関連
- [day_sequence_device](../day_sequence_device/README.md)
- [day_sequence_blend_mode](../day_sequence_blend_mode/README.md)
