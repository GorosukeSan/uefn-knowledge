# spot_light_component

> 要約: 一点から円錐状に光を放つスポットライトコンポーネント（`light_component` を継承）。強度・減衰半径・光源半径・内外の円錐角を持つ。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# A `spot_light_component` emits light from a single point in a cone shape. The shape of the light is defined by two cones: the `InnerConeAngleDegrees`
# and `OuterConeAngleDegrees`. Within the `InnerConeAngleDegrees` the light achieves full brightness. As you go from the extent of the inner radius to the
# extents of the `OuterConeAngleDegrees` a falloff takes place, creating a penumbra, or softening around the `spot_light_component`'s disc of
# illumination. The Radius of the light defines the length of the cones. More simply, this will work like a flash light or stage can light.
spot_light_component<native><public> := class<final>(light_component):
    # Set the visible light intensity emitted in SI unit Candela.
    # Specified before ColorFilter (which multiplies each color component after the intensity calculation and can change the effective intensity of the light).
    var Intensity<public>:float = external {}

    # The bounds of the light's visible influence, in centimeters. This clamping of the light's influence is not physically correct but very important for performance,
    # larger lights cost more. The light falloff is based on Inverse Square law. Towards the tail end of the AttenuationRadius,
    # there is an additional smoothing factor to fade out the light contribution to 0 to avoid a hard cutoff.
    var AttenuationRadius<public>:?float = external {}

    # Radius of the source shape, in centimeters. Note that light shapes which intersect shadow casting geometry can cause shadowing artifacts.
    var SourceRadius<public>:float = external {}

    # The light's inner cone shaped angle in degrees. Clamped between 0.0 and 80.0.
    var InnerConeAngleDegrees<public>:float = external {}

    # The light's outer cone shaped angle in degrees. Clamped between 1.0 and 80.0.
    var OuterConeAngleDegrees<public>:float = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Intensity` | `var Intensity<public>:float = external {}` | 放つ可視光の強さを SI 単位の Candela で設定する。ColorFilter より前の値として指定する（ColorFilter は強さの計算後に各色成分に掛けられるため、実際の光の強さが変わることがある）。 |
| `AttenuationRadius` | `var AttenuationRadius<public>:?float = external {}` | ライトの影響が見える範囲（センチメートル）。影響範囲をここで打ち切るのは物理的には正しくないが、パフォーマンス上とても重要で、大きいライトほど負荷が高くなる。光の減衰は逆二乗の法則に基づく。AttenuationRadius の終端付近では、急な打ち切りを避けるため、光の寄与を 0 へなめらかに落とす補正が追加でかかる。 |
| `SourceRadius` | `var SourceRadius<public>:float = external {}` | 光源の形状の半径（センチメートル）。影を落とすジオメトリと光源の形状が交差すると、影が乱れることがある。 |
| `InnerConeAngleDegrees` | `var InnerConeAngleDegrees<public>:float = external {}` | ライトの内側のコーン角度（度）。0.0 から 80.0 の範囲に丸められる。 |
| `OuterConeAngleDegrees` | `var OuterConeAngleDegrees<public>:float = external {}` | ライトの外側のコーン角度（度）。1.0 から 80.0 の範囲に丸められる。 |

## 例
```verse
using { /Verse.org/SceneGraph }

Narrow(L:spot_light_component):void =
    set L.InnerConeAngleDegrees = 10.0
    set L.OuterConeAngleDegrees = 25.0
    set L.AttenuationRadius = option{800.0}
```
