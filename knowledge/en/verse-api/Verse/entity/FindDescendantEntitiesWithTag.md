# entity.FindDescendantEntitiesWithTag

> Summary: Finds all descendant entities including `InEntity` that has any tags of type `tag_type`. When querying from the simulation entity, the simulation entity itself is not included in the results. The order of the returned entities is unspecified and subject to change.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Finds all descendant entities including `InEntity` that has any tags of type `tag_type`.
# When querying from the simulation entity, the simulation entity itself is not included in the results.
# The order of the returned entities is unspecified and subject to change.
(InEntity:entity).FindDescendantEntitiesWithTag<native><public>(tag_type:castable_subtype(tag))<transacts>:generator(entity)
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.FindDescendantEntitiesWithTag(...)` on a value of `entity`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Tag a on itself, a child, and a grandchild, and not on another child → count` → `3`
- Partially verified (v44.00, in the editor): `In a tree where tags are on only the grandchild and a child on another branch (none on the one in between), compare the count with the count made by recursing with ContainsTag` → `find=2 manual=2` — second direction: tag a on itself, a child, and a grandchild → 3
- Verified (v44.00, in the editor; 2 ways: the expected count and the count by recursing ContainsTag)

## Specification
- In the brute-force path, `InEntity` itself is checked first. If it matches the type it is included (UEFN editor record: added to itself, child and grandchild, 3 results).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation/Tags }

zone_tag := class(tag){}

# 子孫のうち zone_tag を付けた entity
Zones(E:entity):[]entity =
    for (X : E.FindDescendantEntitiesWithTag(zone_tag)):
        X
```
