# entity.ContainsTag

> Summary: Succeeds if at least one tag of type `tag_type` is found in this container, fails otherwise.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SceneGraph`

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
- Verified (v44.00, in the editor; each other's results and the number of FindDescendantEntitiesWithTag results from the parent agree): `Compare ContainsTag / ContainsAnyTag / ContainsAllTags with FindDescendantEntitiesWithTag from the parent, and the count after removal` → `none 000 any(a,c)=0 all(a,b)=0 find=000 | +a+b 110 any(a,c)=1 all(a,b)=1 find=110 | exceptA=1 100 any(a,c)=1 all(a,b)=0 find=100 | +c removeAllA=1 001 any(a,c)=1 all(a,b)=0 find=001`

## Specification
- A derived tag also matches a query for the base type (matches `base=ok` in the UEFN editor record).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation/Tags }

marker_tag := class(tag){}
special_tag := class(marker_tag){}

IsMark(E:entity)<decides><reads>:void =
    E.ContainsTag[marker_tag]

# 条件に使う（not で「付いていない」）
NeedsMark(E:entity):logic =
    if (not E.ContainsTag[marker_tag]):
        true
    else:
        false
```
