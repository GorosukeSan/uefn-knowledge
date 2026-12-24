# vector3
> Summary: The older type for positions and directions, with X (forward), Y (right) and Z (up). New code should use [vector3](../../Verse/vector3/README.md) from `/Verse.org/SpatialMath`.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## When to use it
The module it belongs to, `/UnrealEngine.com/Temporary/SpatialMath`, is deprecated as of v44.00. There are two reasons to keep it for now.

- **Save data of a published island**: changing the type of a saved field to the new `vector3` gives error 3645. With the old type you can keep reading and writing it.
- **`@editable` values already placed**: changing the type loses the values set in the level. Write them down first if you change it.

Everywhere else, read positions with `GetGlobalTransform()` and you get the new type from the start.

## How to use it
This example keeps saving the old type and uses the new type everywhere else.

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/Temporary }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# Save data of a published island. Do not change the type of Position
checkpoint_save := class<final><persistable>:
    Position:SpatialMath.vector3 = SpatialMath.vector3{}

# Call this after loading. The result is the new type, ready for TeleportTo
LoadPosition(Save:checkpoint_save)<reads>:vector3 =
    SpatialMath.FromVector3(Save.Position)

# Call this right before saving
MakeSave(Position:vector3)<transacts>:checkpoint_save =
    OldPosition := SpatialMath.FromVector3(Position)
    checkpoint_save{Position := OldPosition}
```

[FromVector3](../SpatialMath/FromVector3.md) converts in both directions and flips the sign of left and right for you, so there is no need to write `Left := -Y` yourself.

## Rewriting to the new type
| Old type | Type in `/Verse.org` |
| --- | --- |
| `X` | `Forward` |
| `Y` | `-Left` (sign flipped) |
| `Z` | `Up` |
| `LengthXY()`, `LengthSquaredXY()` | `LengthForwardLeft()`, `LengthSquaredForwardLeft()` |
| `MakeUnitVector[]` | `MakeUnitVector()` (does not fail) |

Watch out for `MakeUnitVector`. The old one fails when the length is close to 0 (all three components at about 0.00000001 or less) or a component is `NaN` or `Inf`. The new one does not fail and turns a zero length into a `NaN` direction. If your code relied on the failure in an `if`, add a condition such as `not Offset.IsAlmostZero[1.0]` first.

## Behavior and notes
- As a position, the unit is centimeters.
- `LengthSquared()` is enough for comparing distances. Square the other side too, as in `Offset.LengthSquared() < Radius * Radius`.
- `IsAlmostZero[]` needs a tolerance every time. A negative tolerance always fails.
- `V * W` and `V / W` work per component. Dot and cross products are [functions of the module](../SpatialMath/README.md).

## Declaration
```verse
# 3-dimensional vector with `float` components.
(/UnrealEngine.com/Temporary/SpatialMath:)vector3<native><public> := struct<concrete><computes><persistable>:

# Makes a unit length `vector3` pointing in the same direction of `V`.
# Fails if `V.IsAlmostZero[] or not V.IsFinite[]`.
(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector3).(/UnrealEngine.com/Temporary/SpatialMath:)MakeUnitVector<public>()<decides><reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}

# Returns the length of `V`.
(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector3).(/UnrealEngine.com/Temporary/SpatialMath:)Length<public>()<reads>:float = external {}

# Returns the squared length of `V`.
(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector3).(/UnrealEngine.com/Temporary/SpatialMath:)LengthSquared<public>()<computes><predicts>:float = external {}

# Returns the length of `V` as if `V.Z = 0.0`.
(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector3).LengthXY<public>()<reads>:float = external {}

# Returns the squared length of `V` as if `V.Z = 0.0`.
(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector3).LengthSquaredXY<public>()<reads>:float = external {}

# Returns `V` if all components are finite.
# Fails if any of the components are not finite.
(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector3).(/UnrealEngine.com/Temporary/SpatialMath:)IsFinite<public>()<computes><decides>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}

# Succeeds when each component of `V` is within `AbsoluteTolerance` of `0.0`.
(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector3).(/UnrealEngine.com/Temporary/SpatialMath:)IsAlmostZero<public>(AbsoluteTolerance:float)<computes><decides>:void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `X` | `float` | Positive is forward. 0 if omitted. |
| `Y` | `float` | Positive is right. 0 if omitted. |
| `Z` | `float` | Positive is up. 0 if omitted. |

## Functions
| Function | Description |
| --- | --- |
| `MakeUnitVector` (extension) | Returns the same direction with a length of 1. Fails if there is no direction. |
| `Length`, `LengthSquared` (extension) | Return the length and its square. |
| `LengthXY`, `LengthSquaredXY` (extension) | Return the length ignoring height, and its square. |
| `IsFinite` (extension) | Returns the value if it has no `NaN` or `Inf`. Fails otherwise. |
| `IsAlmostZero` (extension) | Succeeds if all three components are within the tolerance of 0. |

## Related
- [How the two SpatialMath modules differ](../SpatialMath/README.md)
- [Converting and migrating between the two SpatialMath modules](../../../uefn/01_VerseLanguage/SpatialMathTypes.md)
