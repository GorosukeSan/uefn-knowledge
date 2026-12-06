# transform

> Summary: A combination of scale, rotation, and translation, applied in that order.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## Declaration
```verse
# A combination of scale, rotation, and translation, applied in that order.
(/UnrealEngine.com/Temporary/SpatialMath:)transform<native><public> := struct<concrete><computes>:
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Scale` `@editable` | `Scale<native><public>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}` | The scale of this `transform`. |
| `Rotation` `@editable` | `Rotation<native><public>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation = external {}` | The rotation of this `transform`. |
| `Translation` `@editable` | `Translation<native><public>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}` | The location of this `transform`. |

## Specification
### Correspondence with `/Verse.org/SpatialMath`

## Notes
- The transform of `/Verse.org` has been confirmed in the UEFN editor to have a Scale of (1, 1, 1) for `transform{}` (in [../../Verse/transform/README.md](../../Verse/transform/README.md)). The default of `transform{}` here is unverified.

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExTr(P:vector3)<reads>:vector3 =
    T := transform{Translation := vector3{X := 100.0}, Scale := vector3{X := 2.0, Y := 2.0, Z := 2.0}}
    TransformVector(T, P)
```
