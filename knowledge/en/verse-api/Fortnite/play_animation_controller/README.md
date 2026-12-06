# play_animation_controller

> Summary: An interface for playing an animation on an object.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Animation/PlayAnimation`

## Declaration
```verse
# An interface for playing an animation on an object.
play_animation_controller<native><public> := interface<epic_internal>:
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [PlayAndAwait](PlayAndAwait.md) | Play an animation sequence. |
| [Play](Play.md) | Start an animation sequence and obtain an instance to query and manipulate. |

## Notes
- Because of `epic_internal`, user code cannot inherit from or create it.
