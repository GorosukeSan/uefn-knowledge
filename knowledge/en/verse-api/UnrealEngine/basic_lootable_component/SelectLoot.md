# basic_lootable_component.SelectLoot

> Summary: Calls `SelectLoot` on each pool returned by `GetLootPools` and returns an array combining all of the results.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/LootPools`

## Declaration
```verse
# Calls `SelectLoot` on each pool returned by `GetLootPools` and returns an array combining all of the results.
SelectLoot<override>(Instigator:?entity)<transacts><decides>:[]entity = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SelectLoot of a basic_lootable_component that has a custom pool (2 entries) and a weighted_loot_pool (3 rolls)` → `two pools: n=5(a=4,b=1,other=0) customPoolSeen: instigator=set owner=set | noPools: n=0(a=0,b=0,other=0)`
