# physics_object_base_device

> Summary: Base class for various physics-based gameplay elements (e.g. boulders/trees).
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Base class for various physics-based gameplay elements (e.g. boulders/trees).
physics_object_base_device<public> := class<abstract><epic_internal>(prop_spawner_base_device):
```

## Behavior in the editor
<!-- CHK:BEGIN -->

## Notes
- Because of `epic_internal`, user code cannot inherit from or create it.
