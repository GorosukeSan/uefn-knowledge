# entity.ContainsTag

> Summary: Succeeds if at least one tag of type `tag_type` is found in this container, fails otherwise.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Succeeds if at least one tag of type `tag_type` is found in this container, fails otherwise.
ContainsTag<override><native><final>(tag_type:castable_subtype(tag))<decides><reads>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Overriding base functions
- `<final>`: cannot be overridden in a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `ContainsTag (a / base tag / b) on an entity with a attached` → `a=ok base=ok b=fail`
