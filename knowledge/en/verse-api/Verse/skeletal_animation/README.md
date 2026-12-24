# skeletal_animation

> Summary: The type for an animation asset that moves a skeleton, such as a character's. It is experimental and cannot be used in a published island.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
You do not create it. An animation in your project is given to you as a value of this type, and you use it by passing it to `PlaySkeletalAnimation[]` on an entity.

## How to use it
(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Plays a greeting once. Fails if it cannot be played
PlayGreeting<public>(Actor:entity, Greeting:skeletal_animation)<transacts><decides>:void =
    Actor.PlaySkeletalAnimation[Greeting]
```

To stop it midway, keep the returned [play_skeletal_animation_result](../play_skeletal_animation_result/README.md).

## Behavior and notes
- `Evaluate` calculates the pose of the skeleton and is used by the engine. In v44.00 there was no way found to create the `skeleton` it takes, so you have no reason to call it.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4100}
@experimental
# A modifier of skeletons, used to animate meshes using skeletal animation
skeletal_animation<native><public> := class<castable><epic_internal>(modifier(skeleton)):
    Evaluate<native><override>(InValue:skeleton)<reads>:skeleton
```

- `@available {MinUploadedAtFNVersion := 4100}` (usable in projects uploaded with v41.00 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Functions
| Function | Description |
| --- | --- |
| `Evaluate` | Returns the skeleton with this animation applied. |

## Related
- [play_skeletal_animation_result](../play_skeletal_animation_result/README.md)
