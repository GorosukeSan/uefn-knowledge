# directional_light_component

> 要約: 無限遠の光源から来る光を再現するライトコンポーネント。照度 `Illuminance` と光源の角度 `SourceAngleDegrees` を持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# A `directional_light_component` simulates light that is being emitted from a source that is infinitely far away. This means that all shadows cast by this light will be parallel, making this the ideal choice for simulating sunlight.
directional_light_component<native><public> := class<final>(light_component):
    # Intensity of the light hitting the surface. In Lux (Lumen per square meter).
    var Illuminance<public>:float = external {}

    # Angle subtended by light source in degrees (also known as angular diameter). Defaults to 0.5357 which is the angle for our sun.
    var SourceAngleDegrees<public>:float = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Illuminance` | `var Illuminance<public>:float = external {}` | Intensity of the light hitting the surface. In Lux (Lumen per square meter). |
| `SourceAngleDegrees` | `var SourceAngleDegrees<public>:float = external {}` | Angle subtended by light source in degrees (also known as angular diameter). Defaults to 0.5357 which is the angle for our sun. |

## 仕様
- `SourceAngleDegrees` は光源の角度直径。大きくすると影の縁がぼける（物理的な意味から。実機は未確認）。

## 例
```verse
using { /Verse.org/SceneGraph }

Dusk(L:directional_light_component):void =
    set L.Illuminance = 3.0
    set L.SourceAngleDegrees = 1.0
```
