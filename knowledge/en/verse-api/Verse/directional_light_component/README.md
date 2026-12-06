# directional_light_component

> Summary: A `directional_light_component` simulates light that is being emitted from a source that is infinitely far away. This means that all shadows cast by this light will be parallel, making this the ideal choice for simulating sunlight.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/SceneGraph`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# A `directional_light_component` simulates light that is being emitted from a source that is infinitely far away. This means that all shadows cast by this light will be parallel, making this the ideal choice for simulating sunlight.
directional_light_component<native><public> := class<final>(light_component):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Illuminance` | `var Illuminance<public>:float = external {}` | Intensity of the light hitting the surface. In Lux (Lumen per square meter). |
| `SourceAngleDegrees` | `var SourceAngleDegrees<public>:float = external {}` | Angle subtended by light source in degrees (also known as angular diameter). Defaults to 0.5357 which is the angle for our sun. |
