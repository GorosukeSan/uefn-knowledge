# movement_modulator_speed

> 要約: Used by `movement_modulator_device.Speed` to set the speed multiplier and duration of the speed effect.
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used by `movement_modulator_device.Speed` to set the speed multiplier and duration of the speed effect.
movement_modulator_speed<public> := class:
    # The `SpeedMultiplier` value that is applied to the default speed of the affected agent on activation.
    # An agent under the effects of the device will not have the new value applied, if this changes.
    var SpeedMultiplier<public>:float = external {}

    # The time, in seconds, the speed effect lasts on the agent.
    var Duration<public>:float = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `SpeedMultiplier` | `var SpeedMultiplier<public>:float = external {}` | The `SpeedMultiplier` value that is applied to the default speed of the affected agent on activation. An agent under the effects of the device will not have the |
| `Duration` | `var Duration<public>:float = external {}` | The time, in seconds, the speed effect lasts on the agent. |

## 実機での挙動
（未検証）
