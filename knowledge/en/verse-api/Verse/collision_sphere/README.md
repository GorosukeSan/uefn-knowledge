# collision_sphere

> Summary: A collision sphere.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# A collision sphere.
collision_sphere<native><public> := class(collision_element):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Radius` | `var Radius<public>:float = external {}` | The radius of the sphere |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Default Radius of collision_sphere{}, and overlap of spheres with radius 1000 / 10 at 1000 above the cube` → `defaultRadius=50.000000 r1000=hits=11 hitOther=true withSourceComponent=0 r10=hits=0 hitOther=false withSourceComponent=0`
