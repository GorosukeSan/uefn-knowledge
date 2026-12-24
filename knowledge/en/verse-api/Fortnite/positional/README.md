# positional

> Summary: The interface shared by everything that has a place in the level. Characters, props, devices and vehicles all give their position and direction through the same functions.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Game`

## How to use it
This returns the distance between two things in cm. With `positional` as the parameter type, you can pass a character or a prop.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Game }
using { /Verse.org/SpatialMath }

DistanceBetween(A:positional, B:positional)<transacts>:float =
    Distance(A.GetGlobalTransform().Translation, B.GetGlobalTransform().Translation)
```

## Behavior and notes
### The two functions use different coordinates
They return the same place in different types.

| Function | Type | Axes |
| --- | --- | --- |
| `GetGlobalTransform()` | `transform` from `/Verse.org/SpatialMath` | `Forward`, `Left`, `Up` |
| `GetTransform()` | `transform` from `/UnrealEngine.com/Temporary/SpatialMath` | `X` (forward), `Y` (right), `Z` (up) |

`Left` is positive to the left and `Y` is positive to the right, so the sign flips. If you work with Scene Graph `entity`s, `GetGlobalTransform()` needs no conversion ([the two sets of types](../../../uefn/01_VerseLanguage/SpatialMathTypes.md)).

### It only reads
This interface has no way to move things. Use `TeleportTo[]` on the type itself.

## Declaration
```verse
# Implemented by objects to allow reading position information.
positional<native><public> := interface<epic_internal>:
    # Returns the transform of the object.
    GetTransform<public>()<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)transform

    # Returns the transform of the object.
    GetGlobalTransform<public>()<transacts>:(/Verse.org/SpatialMath:)transform = external {}
```

## Functions
| Function | Description |
| --- | --- |
| `GetGlobalTransform` | Returns position, rotation and scale in the `/Verse.org` type |
| `GetTransform` | Returns position, rotation and scale in the `/UnrealEngine.com` type |

## Related
- [fort_character](../fort_character/README.md)
- [creative_prop](../creative_prop/README.md)
