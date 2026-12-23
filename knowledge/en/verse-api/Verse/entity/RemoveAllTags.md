# entity.RemoveAllTags

> Summary: Removes all tag instances of type `tag_type`, succeeds if at least one instance was removed, fails otherwise.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Removes all tag instances of type `tag_type`, succeeds if at least one instance was removed, fails otherwise.
RemoveAllTags<override><native><final>(tag_type:castable_subtype(tag))<transacts><decides>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions
- `<final>`: cannot be overridden in a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `RemoveAllTags[probe_tag_a] twice from a x2, b x1` → `first=ok again=fail b=true`
- Verified (v44.00, in the editor; each other's results and the number of FindDescendantEntitiesWithTag results from the parent agree): `Compare ContainsTag / ContainsAnyTag / ContainsAllTags with FindDescendantEntitiesWithTag from the parent, and the count after removal` → `none 000 any(a,c)=0 all(a,b)=0 find=000 | +a+b 110 any(a,c)=1 all(a,b)=1 find=110 | exceptA=1 100 any(a,c)=1 all(a,b)=0 find=100 | +c removeAllA=1 001 any(a,c)=1 all(a,b)=0 find=001`

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation/Tags }

marker_tag := class(tag){}
special_tag := class(marker_tag){}

# marker_tag とその派生を全部外す。1 つも無ければ失敗
ClearMarks(E:entity)<transacts><decides>:void =
    E.RemoveAllTags[marker_tag]
```
