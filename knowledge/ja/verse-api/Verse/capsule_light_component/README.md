# capsule_light_component

> 要約: カプセル形状から全方向に光を放つライトコンポーネント（`light_component` を継承）。強度・減衰半径・光源半径などを持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/SceneGraph`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# A `capsule_light_component` emits light in all directions into the scene from a capsule shaped source with a specified radius and length. A radius and length of 0 makes it a point light. You can use these
# to simulate any kind of light sources that emit in all directions and need an elongated source shape, such as a long light bulb.
capsule_light_component<native><public> := class<final>(light_component):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Intensity` | `var Intensity<public>:float = external {}` | Set the visible light intensity emitted in SI unit Candela. Specified before ColorFilter (which multiplies each color component after the intensity calculation |
| `AttenuationRadius` | `var AttenuationRadius<public>:?float = external {}` | The bounds of the light's visible influence. This clamping of the light's influence is not physically correct but very important for performance, larger lights |
| `SourceRadius` | `var SourceRadius<public>:float = external {}` | Radius of the source capsule shape in centimeters around the local Z axis. Note that light shapes which intersect shadow casting geometry can cause shadowing ar |
| `SourceLength` | `var SourceLength<public>:float = external {}` | Length of the source capsule shape in centimeters along the local Z axis. Note that light shapes which intersect shadow casting geometry can cause shadowing art |
