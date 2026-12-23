# entity.RemoveAllTagsExcept

> Summary: Removes all tag instances that are not of type `tag_type`, succeeds if at least one instance was removed, fails otherwise.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SceneGraph`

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
- Verified (v44.00, in the editor; each other's results and the number of FindDescendantEntitiesWithTag results from the parent agree): `Compare ContainsTag / ContainsAnyTag / ContainsAllTags with FindDescendantEntitiesWithTag from the parent, and the count after removal` → `none 000 any(a,c)=0 all(a,b)=0 find=000 | +a+b 110 any(a,c)=1 all(a,b)=1 find=110 | exceptA=1 100 any(a,c)=1 all(a,b)=0 find=100 | +c removeAllA=1 001 any(a,c)=1 all(a,b)=0 find=001`

## Specification
- The success condition for both the single type and the array is: number removed − number that were null references > 0. It fails when there is nothing but what is kept (matches `again=fail` in the UEFN editor record).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation/Tags }

marker_tag := class(tag){}
special_tag := class(marker_tag){}

# marker_tag の系統だけを残し、それ以外を外す
KeepOnlyMarks(E:entity)<transacts><decides>:void =
    E.RemoveAllTagsExcept[marker_tag]

# 配列で残す型を複数指定する
KeepTwo(E:entity)<transacts><decides>:void =
    E.RemoveAllTagsExcept[array{marker_tag, special_tag}]
```
