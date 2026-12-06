# basic_stackable_component.Split

> Summary: basic_stackable_component.Split
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
Split<override>(Amount:int)<transacts><decides>:entity = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Split[2] on A(5) with split_prefab_type := entity` → `fail A=5`
- Partially verified (v44.00, in the editor): `Split[2] on A(5) with split_prefab_type := probe_entity (an entity derivative)` → `fail A=5`
- Partially verified (v44.00, in the editor): `Split[3] (all) / [4] (too many) / [0] / [-1] on A(3)` → `all=ok A=3 more=fail zero=fail neg=fail A=3`
