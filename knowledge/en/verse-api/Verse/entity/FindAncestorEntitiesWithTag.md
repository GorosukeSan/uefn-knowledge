# entity.FindAncestorEntitiesWithTag

> Summary: Finds all ancestor entities to `InEntity` that has any tags of type `tag_type`. The order of the returned entities is unspecified and subject to change.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Finds all ancestor entities to `InEntity` that has any tags of type `tag_type`.
# The order of the returned entities is unspecified and subject to change.
(InEntity:entity).FindAncestorEntitiesWithTag<native><public>(tag_type:castable_subtype(tag))<transacts>:generator(entity)
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.FindAncestorEntitiesWithTag(...)` on a value of `entity`

## Behavior in the editor
- v44.00: `FindAncestorEntitiesWithTag from grandchild G (tag a on G, K and P) → count (does it include itself)` → `2`
- v44.00: `Compare 4 ancestor searches and 2 descendant searches with counts from walking GetParent / GetEntities by hand` → `manualUp=3 ancestors=3 firstIsSelf=0 ancComponents=2 ancWithComponent=2 ancWithTag=1 descComponents=3 descWithComponent=3`

## Specification
- Does not include itself (UEFN editor record: tagged G, K and P, searched from G, 2 results).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation/Tags }

zone_tag := class(tag){}

# 祖先のうち zone_tag を付けた entity（自分は含まない）
ZoneAncestors(E:entity):[]entity =
    for (A : E.FindAncestorEntitiesWithTag(zone_tag)):
        A
```
