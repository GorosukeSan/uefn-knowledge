# entity.AddTag

> Summary: Adds a `tag` instance to this entity. Returns a `tag_key` that is uniquely associated with the added instance.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Adds a `tag` instance to this entity. Returns a `tag_key` that is uniquely associated with the added instance.
AddTag<override><native><final>(Tag:tag)<transacts>:tag_key
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions
- `<final>`: cannot be overridden in a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `AddTag a tag of the same type twice` → `contains=true keysEqual=false`
- Partially verified (v44.00, in the editor): `AddTag the same type twice, and look at the count of FindDescendantEntitiesWithTag and ContainsTag after RemoveTag in the order K1 → K2` → `find=1 remove1=ok contains=t remove2=ok contains=f` — second direction: contains=true keysEqual=false
