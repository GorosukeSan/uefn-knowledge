# capsule_light_component

> 要約: カプセル形状から全方向に光を放つライトコンポーネント（`light_component` を継承）。強度・減衰半径・光源半径などを持つ。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# A `capsule_light_component` emits light in all directions into the scene from a capsule shaped source with a specified radius and length. A radius and length of 0 makes it a point light. You can use these
# to simulate any kind of light sources that emit in all directions and need an elongated source shape, such as a long light bulb.
capsule_light_component<native><public> := class<final>(light_component):
    # Set the visible light intensity emitted in SI unit Candela.
    # Specified before ColorFilter (which multiplies each color component after the intensity calculation and can change the effective intensity of the light).
    var Intensity<public>:float = external {}

    # The bounds of the light's visible influence. This clamping of the light's influence is not physically correct but very important for performance,
    # larger lights cost more. The light falloff is based on Inverse Square law. Towards the tail end of the AttenuationRadius,
    # there is an additional smoothing factor to fade out the light contribution to 0 to avoid a hard cutoff.
    var AttenuationRadius<public>:?float = external {}

    # Radius of the source capsule shape in centimeters around the local Z axis. Note that light shapes which intersect shadow casting geometry can cause shadowing artifacts.
    var SourceRadius<public>:float = external {}

    # Length of the source capsule shape in centimeters along the local Z axis. Note that light shapes which intersect shadow casting geometry can cause shadowing artifacts.
    var SourceLength<public>:float = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Intensity` | `var Intensity<public>:float = external {}` | 放つ可視光の強さを SI 単位の Candela で設定する。ColorFilter より前の値として指定する（ColorFilter は強さの計算後に各色成分に掛けられるため、実際の光の強さが変わることがある）。 |
| `AttenuationRadius` | `var AttenuationRadius<public>:?float = external {}` | ライトの影響が見える範囲。影響範囲をここで打ち切るのは物理的には正しくないが、パフォーマンス上とても重要で、大きいライトほど負荷が高くなる。光の減衰は逆二乗の法則に基づく。AttenuationRadius の終端付近では、急な打ち切りを避けるため、光の寄与を 0 へなめらかに落とす補正が追加でかかる。 |
| `SourceRadius` | `var SourceRadius<public>:float = external {}` | ローカル Z 軸まわりのカプセル形状の光源の半径（センチメートル）。影を落とすジオメトリと光源の形状が交差すると、影が乱れることがある。 |
| `SourceLength` | `var SourceLength<public>:float = external {}` | ローカル Z 軸に沿ったカプセル形状の光源の長さ（センチメートル）。影を落とすジオメトリと光源の形状が交差すると、影が乱れることがある。 |

## 例
```verse
using { /Verse.org/SceneGraph }

Tube(L:capsule_light_component):void =
    set L.SourceLength = 120.0
    set L.SourceRadius = 4.0
```
