# skeletal_animation.Evaluate

> Summary: skeletal_animation.Evaluate
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
Evaluate<native><override>(InValue:skeleton)<reads>:skeleton
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Overriding base functions

## Behavior in the editor
- No way for user code to create the skeleton value for the argument has been found as of v44.00.

## Example
```verse
using { /Verse.org/SceneGraph }

Pose(A:skeletal_animation, S:skeleton):skeleton =
    A.Evaluate(S)
```
