# movement_modulator_impulse

> 要約: `movement_modulator_device.Impulse`でimpulseの効果を設定するために使う。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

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
| `Impulse` | `var Impulse<public>:(/Verse.org/SpatialMath:)vector3 = external {}` | `ShouldUseInstigatorForward`の設定に応じて、deviceかagentの前方向を基準に適用するimpulse。適用されるのは前方向と上方向だけ。 |
| `ShouldApplyUpwardImpulseToProps` | `var ShouldApplyUpwardImpulseToProps<public>:logic = external {}` | `Impulse.Up`を、物理挙動をするcreative_propに適用するかどうかを決める。 |
| `ShouldUseInstigatorForward` | `var ShouldUseInstigatorForward<public>:logic = external {}` | trueなら、`Impulse`は起動させた相手の前方向を基準に適用される。falseなら、deviceの前方向を基準に適用される。 |
