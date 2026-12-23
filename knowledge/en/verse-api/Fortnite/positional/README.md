# positional

> Summary: Implemented by objects to allow reading position information.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Game`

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
| Function | Description (digest) |
| --- | --- |
| [GetTransform](GetTransform.md) | Returns the transform of the object. |
| [GetGlobalTransform](GetGlobalTransform.md) | Returns the transform of the object. |

## Notes
- Because of `epic_internal`, user code cannot inherit from or create it.
