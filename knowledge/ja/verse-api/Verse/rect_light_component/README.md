# rect_light_component

> 要約: 長方形の面から指向性のある光を放つライトコンポーネント（`light_component` を継承）。強度・減衰半径・幅・高さ・バーンドアなどを持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/SceneGraph`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# A `rect_light_component` emits light into the scene from a rectangular plane with a specified width and height. You can use these
# to simulate any kind of light sources that have rectangular areas, such as televisions or monitor screens, overhead lighting
# fixtures, or wall sconces.
rect_light_component<native><public> := class<final>(light_component):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Intensity` | `var Intensity<public>:float = external {}` | Set the visible light intensity emitted in SI unit Candela. Specified before ColorFilter (which multiplies each color component after the intensity calculation |
| `AttenuationRadius` | `var AttenuationRadius<public>:?float = external {}` | The bounds of the light's visible influence, in centimeters. This clamping of the light's influence is not physically correct but very important for performance |
| `SourceWidth` | `var SourceWidth<public>:float = external {}` | The width of the light source rect, in centimeters. Note that light source shapes which intersect shadow casting geometry can cause shadowing artifacts. |
| `SourceHeight` | `var SourceHeight<public>:float = external {}` | The height of the light source rect, in centimeters. Note that light source's shapes which intersect shadow casting geometry can cause shadowing artifacts. |
| `BarnDoorAngleDegrees` | `var BarnDoorAngleDegrees<public>:float = external {}` | The angle of the barn door in degrees attached to the light source rect. Clamped between 0.0 and 90.0 degrees. |
| `BarnDoorLength` | `var BarnDoorLength<public>:float = external {}` | The length of the barn door attached to the light source rect, in centimeters. |
