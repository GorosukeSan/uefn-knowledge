# SpatialMath.FromVector3

> Summary: Converts a position or direction `vector3` between the old type (X, Y, Z) and the new one (`Forward`, `Left`, `Up`). Both directions use the same name.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## Result of the conversion
Only the sideways axis changes sign. Both types use centimeters, so lengths stay the same.

| Value passed | Value returned |
| --- | --- |
| Old type (X=1, Y=2, Z=3) | `Forward`=1, `Left`=-2, `Up`=3 |
| New type (Forward=3, Left=1, Up=2) | X=3, Y=-1, Z=2 |

Do not use it for scale. The sideways scale would become negative and mirror the object. Use `FromScalarVector3`.

## How to call it
Names clash easily when both types appear in one file. Put the conversions in a file of their own and let the other files have a `using` only for `/Verse.org/SpatialMath`. The callers then never write the name of the old type.

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/Temporary }
using { /Verse.org/SpatialMath }

# From the old type to the new one
(OldPosition:SpatialMath.vector3).ToVerse<public>()<reads>:vector3 =
    SpatialMath.FromVector3(OldPosition)

# From the new type to the old one
(Position:vector3).ToOld<public>()<reads>:SpatialMath.vector3 =
    SpatialMath.FromVector3(Position)
```

As extension functions they read as `OldPosition.ToVerse()`. `SpatialMath.` refers to this module when `/UnrealEngine.com/Temporary` is in a `using`. A plain `vector3` is the type from `/Verse.org/SpatialMath`.

The fully qualified call `(/UnrealEngine.com/Temporary/SpatialMath:)FromVector3(V)` gives error 3506. Use the form above, or add a `using` for `/UnrealEngine.com/Temporary/SpatialMath` and call `FromVector3(V)`.

## Declaration
```verse
# /UnrealEngine.com/Temporary/SpatialMath
@available {MinUploadedAtFNVersion := 3400}
# Util function for converting a translation/position `vector3` from /UnrealEngine.com/Temporary/SpatialMath to a `vector3` from /Verse.org/SpatialMath.
FromVector3<public>(InVector3:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<reads>:(/Verse.org/SpatialMath:)vector3 = external {}

@available {MinUploadedAtFNVersion := 3400}
# Util function for converting a translation/position `vector3` from /Verse.org/SpatialMath to a `vector3` from /UnrealEngine.com/Temporary/SpatialMath.
FromVector3<public>(InVector3:(/Verse.org/SpatialMath:)vector3)<reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}
```

## Related
- [SpatialMath (the two modules)](README.md)
- [Converting and migrating between the two modules](../../../uefn/01_VerseLanguage/SpatialMathTypes.md)
