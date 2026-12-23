# UE6 Scene Graph seen from UEFN: differences and cautions

> Summary: Type names and inheritance follow the same line as UEFN. Availability is decided by @available (uploaded-at version) and the epic_internal / experimental markers on the class. A declaration in UE6 does not mean you can use it in UEFN.
> Applies to: UE6 development branch (main, 2026-11) | Confidence: Source-read

## What it does

Checkpoints for applying UE6 declarations to UEFN code, or moving UEFN code to UE6. UEFN behaviour was not verified on this page.

## How to use it

Before using a new API, check in this order:

1. The declaration's `@available{MinUploadedAtFNVersion := NNNN}`. The number is the version times 100 (4400 is v44.00). It is unavailable if the project's uploaded-at version is lower.
2. The class markers. Even with a public name, an `epic_internal` class cannot be constructed or subclassed.
3. Whether it is `@experimental`.
4. Finally, confirm with a UEFN build and the digest.

### Main additions by version

| Condition | Main items |
|---|---|
| 3800 | Limiting which players see an entity (`SetPresentableToPlayers`) |
| 4000 | `component.OnReceive`, rarity / stackable |
| 4300 | `entity_handle`, `component_handle`, `mesh_part_handle` |
| 4400 | `entity` implements `origin`, `occupancy_component` |

## How it works

Behaviours to watch. All are read from UE6 declarations and source and may differ in UEFN.

- Under v44.00 and later conditions the entity itself is an origin. The old `entity_origin` is a deprecated type that remains for projects under earlier conditions. You cannot implement `origin` yourself.
- `GetGlobalTransform` / `SetGlobalTransform` have `<predicts>`. The variants with `Predicts` in their names are deprecated.
- Only the `PrePhysics` and `PostPhysics` tick phases are public.
- One light per entity (`light_component` is `<final_super>`).
- The types `mesh_component`, `sound_component` and `particle_system_component` are themselves epic_internal.
- `simulation_entity` / `level_entity` cannot be used as types. Get them as `entity` with `GetSimulationEntity[]`.
- `FindDescendantEntities` includes the entity itself.
- Consuming `SendUp` does not stop other components on the same entity.
- `OnSimulate` does not run on clients.
- A prefab with unset fields cannot be constructed with `{}` ([Prefab](Prefab.md)).
- `text_display_component` is deprecated.

## Pitfalls

Do not assume that a declaration in UE6 is usable in UEFN. Physics collision events, `physics_component`, `capsule_mesh_component`, vehicle components and the extra tick phases are experimental or epic_internal. The error message shown when `@available` rejects something was not checked.

## Related

- [Overview](Overview.md)
- [BuiltinComponents](BuiltinComponents.md)
- [uefn: SceneGraphApiConstraints](../../uefn/02_SceneGraphDesign/SceneGraphApiConstraints.md)
