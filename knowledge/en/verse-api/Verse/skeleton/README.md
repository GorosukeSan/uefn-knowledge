# skeleton

> Summary: The skeleton of a character or similar mesh: a collection of bones that a [skeletal_animation](../skeletal_animation/README.md) moves.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## How to use it
You do not work with it directly in your own code. You cannot create or inherit from it, and no function to read or write bones is public (v44.10).

To play an animation, call `PlaySkeletalAnimation[]` on the `entity`; you do not need to touch the skeleton yourself. See [skeletal_animation](../skeletal_animation/README.md).

## Behavior and notes
It is `@experimental`, so you cannot use it in a published island.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4100}
@experimental
# Skeletons are collections of bones & sets/chains
skeleton<native><public> := class<epic_internal>:
```
