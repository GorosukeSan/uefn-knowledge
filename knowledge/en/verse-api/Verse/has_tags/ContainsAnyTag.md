# has_tags.ContainsAnyTag

> Summary: Succeeds if at least of the types in `tag_types` is found in this container, fails otherwise. Note that this means that if `tag_types` is empty this call fails.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Simulation/Tags`

## Declaration
```verse
# Succeeds if at least of the types in `tag_types` is found in this container, fails otherwise. Note that this means that if `tag_types` is empty this call fails.
ContainsAnyTag<native_callable><public>(tag_types:[]castable_subtype(tag))<decides><reads>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Called from native code (many of these are meant to be overridden, for example event receivers)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `ContainsAnyTag[b,c] / [c,parent] / [] on an entity with a and child` → `bc=fail c+parent=ok empty=fail`

## Example
```verse
using { /Verse.org/Simulation/Tags }
using { /Verse.org/Simulation }

fire_tag := class(tag){}
ice_tag := class(tag){}

HasElement(Target:has_tags)<reads><decides>:void =
    Target.ContainsAnyTag[array{fire_tag, ice_tag}]
```
