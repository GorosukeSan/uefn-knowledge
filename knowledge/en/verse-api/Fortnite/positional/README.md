# positional

> Summary: Implemented by objects to allow reading position information.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Game`

## Declaration
```verse
# Implemented by objects to allow reading position information.
positional<native><public> := interface<epic_internal>:
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [GetTransform](GetTransform.md) | Returns the transform of the object. |
| [GetGlobalTransform](GetGlobalTransform.md) | Returns the transform of the object. |

## Notes
- Because of `epic_internal`, user code cannot inherit from or create it.
