# collision_capsule

> Summary: A collision capsule aligned along the Z axis.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# A collision capsule aligned along the Z axis.
collision_capsule<native><public> := class(collision_element):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Radius` | `var Radius<public>:float = external {}` | The radius of the capsule |
| `Length` | `var Length<public>:float = external {}` | The length of the capsule's cylindrical section (distance between the two end cap centers) |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Defaults of collision_capsule{} and capsules of Length 400 / 100 placed 200 above B` → `default=(R=50.000000,L=100.000000) tall=hits=15 hitOther=true withSourceComponent=0 short=hits=0 hitOther=false withSourceComponent=0`
