# entity_handle

> Summary: Refers to an entity without granting access to it.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Refers to an entity without granting access to it.
entity_handle<public> := class<computes><epic_internal>:
    # Returns the entity this handle refers to. Fails if the entity is not accessible.
    GetEntity<public>()<decides><reads>:entity = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Functions
| Function | Description (digest) |
| --- | --- |
| [GetEntity](GetEntity.md) | Returns the entity this handle refers to. Fails if the entity is not accessible. |

## Declaration
```verse
# /Verse.org/SceneGraph
@available {MinUploadedAtFNVersion := 4300}
# Refers to an entity without granting access to it.
entity_handle<public> := class<computes><epic_internal>:
    # Returns the entity this handle refers to. Fails if the entity is not accessible.
    GetEntity<public>()<decides><reads>:entity = external {}
```

## Functions
| Function | Content |
|---|---|
| [GetEntity](GetEntity.md) | Returns the referenced entity. Fails if no value is set |

## Properties
- Because it is a class of `<epic_internal>`, **it can be neither constructed nor inherited** (Verified (v43.12, in the editor): `entity_handle{}` and `class(entity_handle)` give error 3593, an illegal access to an epic_internal class constructor).
- The class of `<computes>`. It cannot be compared (it is not `<unique>`). It cannot be used for equality checks or as a map key (error 3509).
- Derivation: `component_handle(t)` → `mesh_part_handle`. `mesh_part_handle` can be passed as an argument of this type. Conversely, you can go back down with `mesh_part_handle[H]`.

## Where to get it
- `overlap_hit` / `sweep_hit` / `collision_hit` of `SourceMeshHandle` / `TargetMeshHandle` (the type is `mesh_part_handle`).
- In the digest of v43.10, there is no other public API that returns this type.

## Related
- `MeshPartHandle`
- [component_handle](../component_handle/README.md) / [mesh_part_handle](../mesh_part_handle/README.md)
