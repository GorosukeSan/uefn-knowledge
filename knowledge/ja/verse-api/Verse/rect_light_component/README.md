# rect_light_component

> 要約: 長方形の面から指向性のある光を放つライトコンポーネント（`light_component` を継承）。強度・減衰半径・幅・高さ・バーンドアなどを持つ。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# A `rect_light_component` emits light into the scene from a rectangular plane with a specified width and height. You can use these
# to simulate any kind of light sources that have rectangular areas, such as televisions or monitor screens, overhead lighting
# fixtures, or wall sconces.
rect_light_component<native><public> := class<final>(light_component):
    # Set the visible light intensity emitted in SI unit Candela.
    # Specified before ColorFilter (which multiplies each color component after the intensity calculation and can change the effective intensity of the light).
    var Intensity<public>:float = external {}

    # The bounds of the light's visible influence, in centimeters. This clamping of the light's influence is not physically correct but very important for performance,
    # larger lights cost more. The light falloff is based on Inverse Square law. Towards the tail end of the AttenuationRadius,
    # there is an additional smoothing factor to fade out the light contribution to 0 to avoid a hard cutoff.
    var AttenuationRadius<public>:?float = external {}

    # The width of the light source rect, in centimeters. Note that light source shapes which intersect shadow casting geometry can cause shadowing artifacts.
    var SourceWidth<public>:float = external {}

    # The height of the light source rect, in centimeters. Note that light source's shapes which intersect shadow casting geometry can cause shadowing artifacts.
    var SourceHeight<public>:float = external {}

    # The angle of the barn door in degrees attached to the light source rect. Clamped between 0.0 and 90.0 degrees.
    var BarnDoorAngleDegrees<public>:float = external {}

    # The length of the barn door attached to the light source rect, in centimeters.
    var BarnDoorLength<public>:float = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Intensity` | `var Intensity<public>:float = external {}` | 放つ可視光の強さを SI 単位の Candela で設定する。ColorFilter より前の値として指定する（ColorFilter は強さの計算後に各色成分に掛けられるため、実際の光の強さが変わることがある）。 |
| `AttenuationRadius` | `var AttenuationRadius<public>:?float = external {}` | ライトの影響が見える範囲（センチメートル）。影響範囲をここで打ち切るのは物理的には正しくないが、パフォーマンス上とても重要で、大きいライトほど負荷が高くなる。光の減衰は逆二乗の法則に基づく。AttenuationRadius の終端付近では、急な打ち切りを避けるため、光の寄与を 0 へなめらかに落とす補正が追加でかかる。 |
| `SourceWidth` | `var SourceWidth<public>:float = external {}` | 矩形光源の幅（センチメートル）。影を落とすジオメトリと光源の形状が交差すると、影が乱れることがある。 |
| `SourceHeight` | `var SourceHeight<public>:float = external {}` | 矩形光源の高さ（センチメートル）。影を落とすジオメトリと光源の形状が交差すると、影が乱れることがある。 |
| `BarnDoorAngleDegrees` | `var BarnDoorAngleDegrees<public>:float = external {}` | 矩形光源に付いたバーンドアの角度（度）。0.0 から 90.0 度の範囲に丸められる。 |
| `BarnDoorLength` | `var BarnDoorLength<public>:float = external {}` | 矩形光源に付いたバーンドアの長さ（センチメートル）。 |

## 例
```verse
using { /Verse.org/SceneGraph }

Screen(L:rect_light_component):void =
    set L.SourceWidth = 160.0
    set L.SourceHeight = 90.0
    set L.BarnDoorAngleDegrees = 45.0
```
