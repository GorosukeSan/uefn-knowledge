# entity.RemoveAllTagsExcept

> Summary: Removes all tag instances that are not of type `tag_type`, succeeds if at least one instance was removed, fails otherwise.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Removes all tag instances that are not of type `tag_type`, succeeds if at least one instance was removed, fails otherwise.
RemoveAllTagsExcept<override><native><final>(tag_type:castable_subtype(tag))<transacts><decides>:void

# Removes all tag instances that are not of any of the types in `tag_types`, succeeds if at least one instance was removed, fails otherwise.
RemoveAllTagsExcept<override><native><final>(tag_types:[]castable_subtype(tag))<transacts><decides>:void
```

- Overloads: 2

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions
- `<final>`: cannot be overridden in a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `RemoveAllTagsExcept[probe_tag_a] twice on a, b, c` → `single=ok a=t b=f again=fail`
- Partially verified (v44.00, in the editor): `RemoveAllTagsExcept[array{a, b}] from a, b, c` → `arr=ok a=t b=t c=f`
