# contact_point

> Summary: contact_point
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
@experimental
contact_point<native><public> := struct<epic_internal>:
    ContactPosition<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}

    ContactNormal<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}

    ContactImpulse<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}

    ContactDepth<native><public>:float = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `ContactPosition` | `ContactPosition<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}` |  |
| `ContactNormal` | `ContactNormal<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}` |  |
| `ContactImpulse` | `ContactImpulse<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}` |  |
| `ContactDepth` | `ContactDepth<native><public>:float = external {}` |  |

## Declaration
```verse
# /Verse.org/SceneGraph
@available {MinUploadedAtFNVersion := 4300}
@experimental
contact_point<native><public> := struct<epic_internal>:
    ContactPosition<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}
    ContactNormal<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}
    ContactImpulse<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}
    ContactDepth<native><public>:float = external {}
```

## Fields
| Field | Description (guessed from the name because the digest has no comment) |
|---|---|
| `ContactPosition` | World position of the contact point |
| `ContactNormal` | Normal of the contact surface |
| `ContactImpulse` | Impact (impulse) produced by the contact |
| `ContactDepth` | Penetration depth |

## Related
- [collision_hit](../collision_hit/README.md)

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

# Depth of the most deeply penetrating contact point
MaxDepth(H:collision_hit):float =
    var Deepest:float = 0.0
    for (P : H.ContactPoints):
        if (P.ContactDepth > Deepest):
            set Deepest = P.ContactDepth
    Deepest
```
