# tag_key

> Summary: A `tag_key` is the return value from adding a `tag` to a container implementing the `has_tags` interface, and is used to selectively remove such an instance from the same container.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Simulation/Tags`

## Declaration
```verse
@import_as("/*.FVerseTagKey")
# A `tag_key` is the return value from adding a `tag` to a container implementing the `has_tags` interface, and is used to selectively remove such an instance from the same container.
tag_key<native><public> := struct<uht_comparable><internal>:
```

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Compare tag_key of different entities / of the same entity with =` → `acrossEntities=ne sameEntity=ne self=eq`
