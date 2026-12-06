# directional_light_component

> 要約: 無限遠の光源から来る光を再現するライトコンポーネント。照度 `Illuminance` と光源の角度 `SourceAngleDegrees` を持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/SceneGraph`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# A `directional_light_component` simulates light that is being emitted from a source that is infinitely far away. This means that all shadows cast by this light will be parallel, making this the ideal choice for simulating sunlight.
directional_light_component<native><public> := class<final>(light_component):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Illuminance` | `var Illuminance<public>:float = external {}` | Intensity of the light hitting the surface. In Lux (Lumen per square meter). |
| `SourceAngleDegrees` | `var SourceAngleDegrees<public>:float = external {}` | Angle subtended by light source in degrees (also known as angular diameter). Defaults to 0.5357 which is the angle for our sun. |
