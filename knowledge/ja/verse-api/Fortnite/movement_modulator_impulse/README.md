# movement_modulator_impulse

> 要約: Used by `movement_modulator_device.Impulse` to set the impulse effect.
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used by `movement_modulator_device.Impulse` to set the impulse effect.
movement_modulator_impulse<public> := class:
    # An impulse applied relative to the forward of the device or agent, as defined by `ShouldUseInstigatorForward`. Only forward and up are applied.
    var Impulse<public>:(/Verse.org/SpatialMath:)vector3 = external {}

    # Determines if the `Impulse.Up` applies to physical creative_props.
    var ShouldApplyUpwardImpulseToProps<public>:logic = external {}

    # If true, `Impulse` is applied relative to the instigator`s forward.
    # If false, `Impulse` is applied relative to the device`s forward.
    var ShouldUseInstigatorForward<public>:logic = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Impulse` | `var Impulse<public>:(/Verse.org/SpatialMath:)vector3 = external {}` | An impulse applied relative to the forward of the device or agent, as defined by `ShouldUseInstigatorForward`. Only forward and up are applied. |
| `ShouldApplyUpwardImpulseToProps` | `var ShouldApplyUpwardImpulseToProps<public>:logic = external {}` | Determines if the `Impulse.Up` applies to physical creative_props. |
| `ShouldUseInstigatorForward` | `var ShouldUseInstigatorForward<public>:logic = external {}` | If true, `Impulse` is applied relative to the instigator`s forward. If false, `Impulse` is applied relative to the device`s forward. |

## 実機での挙動
（未検証）
