# stackable_component.Split

> Summary: stackable_component.Split
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
Split<native_callable><public>(Amount:int)<transacts><decides>:entity
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Called from native code (many of these are meant to be overridden, for example event receivers)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Split[2] on a basic_stackable(5) with no prefab set` → `fail A=5`

## Specification
- On `basic_stackable_component` with no prefab set (5 items), `Split[2]` fails and `StackSize` stays 5 (UEFN editor record: `fail A=5`). When it fails, the changes are rolled back.
- The abstract base declaration states no rule for the range of `Amount`. How 0, negative and too-large values are handled depends on the derived implementation (→ `basic_stackable_component.Split`. In the editor with no prefab set, all failed except the full amount).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 2 個取り出して、取り出せたら元と同じ親に追加する
TakeTwo(S:stackable_component):void =
    if (Taken := S.Split[2], Parent := S.Entity.GetParent[]):
        Parent.AddEntities(array{Taken})
```
