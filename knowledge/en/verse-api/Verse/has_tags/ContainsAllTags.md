# has_tags.ContainsAllTags

> Summary: Fails if at least one type in `tag_types` cannot be found in this container, succeeds otherwise. Note that this means that if `tag_types` is empty this call succeeds.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Simulation/Tags`

## Declaration
```verse
# Fails if at least one type in `tag_types` cannot be found in this container, succeeds otherwise. Note that this means that if `tag_types` is empty this call succeeds.
ContainsAllTags<native_callable><public>(tag_types:[]castable_subtype(tag))<decides><reads>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Called from native code (many of these are meant to be overridden, for example event receivers)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `ContainsAllTags[a,b] / [a,parent] / [] on an entity that has a and child` → `ab=fail a+parent=ok empty=ok`

## Example
```verse
using { /Verse.org/Simulation/Tags }
using { /Verse.org/Simulation }

fire_tag := class(tag){}
ice_tag := class(tag){}

HasBoth(Target:has_tags)<reads><decides>:void =
    # 両方の型がそろっているときだけ成功する
    Target.ContainsAllTags[array{fire_tag, ice_tag}]
```
