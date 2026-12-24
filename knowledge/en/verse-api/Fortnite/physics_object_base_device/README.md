# physics_object_base_device

> Summary: The common parent of physics-driven props such as rolling boulders and falling trees.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
You cannot create this type directly (`<epic_internal>`). Use [physics_boulder_device](../physics_boulder_device/README.md) or [physics_tree_device](../physics_tree_device/README.md) as the `@editable` type.

It has no functions of its own. `SpawnObject` and `DestroyAllSpawnedObjects`, which work on both, come from its parent, [prop_spawner_base_device](../prop_spawner_base_device/README.md).

If you only want to push a placed prop with physics, apply force to a [creative_prop](../creative_prop/README.md) instead.

## Declaration
```verse
# Base class for various physics-based gameplay elements (e.g. boulders/trees).
physics_object_base_device<public> := class<abstract><epic_internal>(prop_spawner_base_device):
```
