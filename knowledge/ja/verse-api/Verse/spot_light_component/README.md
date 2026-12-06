# spot_light_component

> 要約: 一点から円錐状に光を放つスポットライトコンポーネント（`light_component` を継承）。強度・減衰半径・光源半径・内外の円錐角を持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/SceneGraph`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# A `spot_light_component` emits light from a single point in a cone shape. The shape of the light is defined by two cones: the `InnerConeAngleDegrees`
# and `OuterConeAngleDegrees`. Within the `InnerConeAngleDegrees` the light achieves full brightness. As you go from the extent of the inner radius to the
# extents of the `OuterConeAngleDegrees` a falloff takes place, creating a penumbra, or softening around the `spot_light_component`'s disc of
# illumination. The Radius of the light defines the length of the cones. More simply, this will work like a flash light or stage can light.
spot_light_component<native><public> := class<final>(light_component):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Intensity` | `var Intensity<public>:float = external {}` | Set the visible light intensity emitted in SI unit Candela. Specified before ColorFilter (which multiplies each color component after the intensity calculation |
| `AttenuationRadius` | `var AttenuationRadius<public>:?float = external {}` | The bounds of the light's visible influence, in centimeters. This clamping of the light's influence is not physically correct but very important for performance |
| `SourceRadius` | `var SourceRadius<public>:float = external {}` | Radius of the source shape, in centimeters. Note that light shapes which intersect shadow casting geometry can cause shadowing artifacts. |
| `InnerConeAngleDegrees` | `var InnerConeAngleDegrees<public>:float = external {}` | The light's inner cone shaped angle in degrees. Clamped between 0.0 and 80.0. |
| `OuterConeAngleDegrees` | `var OuterConeAngleDegrees<public>:float = external {}` | The light's outer cone shaped angle in degrees. Clamped between 1.0 and 80.0. |
