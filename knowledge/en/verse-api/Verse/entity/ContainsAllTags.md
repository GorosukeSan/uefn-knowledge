# entity.ContainsAllTags

> Summary: Fails if at least one type in `tag_types` cannot be found in this container, succeeds otherwise. Note that this means that if `tag_types` is empty this call succeeds.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Fails if at least one type in `tag_types` cannot be found in this container, succeeds otherwise. Note that this means that if `tag_types` is empty this call succeeds.
ContainsAllTags<override><native><final>(tag_types:[]castable_subtype(tag))<decides><reads>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Overriding base functions
- `<final>`: cannot be overridden in a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `ContainsAllTags (empty / a / a,b) on an entity with only a attached` → `empty=ok a=ok ab=fail`
- Verified (v44.00, in the editor; each other's results and the number of FindDescendantEntitiesWithTag results from the parent agree): `Compare ContainsTag / ContainsAnyTag / ContainsAllTags with FindDescendantEntitiesWithTag from the parent, and the count after removal` → `none 000 any(a,c)=0 all(a,b)=0 find=000 | +a+b 110 any(a,c)=1 all(a,b)=1 find=110 | exceptA=1 100 any(a,c)=1 all(a,b)=0 find=100 | +c removeAllA=1 001 any(a,c)=1 all(a,b)=0 find=001`

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation/Tags }

marker_tag := class(tag){}
special_tag := class(marker_tag){}

# 2 つとも付いているか
HasBoth(E:entity)<decides><reads>:void =
    E.ContainsAllTags[array{marker_tag, special_tag}]
```
