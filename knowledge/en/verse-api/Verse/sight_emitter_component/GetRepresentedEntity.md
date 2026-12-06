# sight_emitter_component.GetRepresentedEntity

> Summary: Returns the entity this emitter attributes perceptions to. Override for dynamic attribution, e.g. a held weapon attributing to its wielder. Defaults to the entity this emitter is attached to.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Perception`

## Declaration
```verse
# Returns the entity this emitter attributes perceptions to.
# Override for dynamic attribution, e.g. a held weapon attributing to its wielder.
# Defaults to the entity this emitter is attached to.
GetRepresentedEntity<public>()<transacts>:entity_handle = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Whether GetRepresentedEntity() is its own entity` → `self=true`
