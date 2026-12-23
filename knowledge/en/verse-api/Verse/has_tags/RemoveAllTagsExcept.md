# has_tags.RemoveAllTagsExcept

> Summary: Removes all tag instances that are not of type `tag_type`, succeeds if at least one instance was removed, fails otherwise.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Simulation/Tags`

## Declaration
```verse
# Removes all tag instances that are not of type `tag_type`, succeeds if at least one instance was removed, fails otherwise.
RemoveAllTagsExcept<native_callable><public>(tag_type:castable_subtype(tag))<transacts><decides>:void

# Removes all tag instances that are not of any of the types in `tag_types`, succeeds if at least one instance was removed, fails otherwise.
RemoveAllTagsExcept<native_callable><public>(tag_types:[]castable_subtype(tag))<transacts><decides>:void
```

- Overloads: 2

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Called from native code (many of these are meant to be overridden, for example event receivers)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `RemoveAllTagsExcept[p24_parent_tag] on an entity with child and a` → `exceptParent=ok child?=t a?=f`
- Partially verified (v44.00, in the editor): `RemoveAllTagsExcept[empty array] twice on an entity that has a and b` → `exceptEmpty=ok a?=f b?=f again=fail`

## Example
```verse
using { /Verse.org/Simulation/Tags }
using { /Verse.org/Simulation }

keep_tag := class(tag){}

KeepOnly(Target:has_tags)<transacts>:void =
    # keep_tag 以外をすべて外す
    if (Target.RemoveAllTagsExcept[keep_tag]):
        Print("other tags removed")
```
