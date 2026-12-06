# basic_stackable_component

> Summary: basic_stackable_component
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/SceneGraph`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
basic_stackable_component<native><public> := class(stackable_component):
```

- `@available {MinUploadedAtFNVersion := 4000}` (usable in projects uploaded with v40.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `split_prefab_type` `@editable` | `split_prefab_type<native><public>:castable_concrete_subtype(entity) = external {}` | The prefab used when this entity merges with another or when it is split into a new instance. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Split](Split.md) |  |
| [CanMergeInto](CanMergeInto.md) | Succeeds if this entity can be merged into the target entity. Merging an entity with itself will always fail. |
