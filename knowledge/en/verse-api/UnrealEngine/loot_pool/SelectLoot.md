# loot_pool.SelectLoot

> Summary: Returns the entities to be granted as loot, as determined by `Context`. Fails if a loot selection cannot be made.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/LootPools`

## Declaration
```verse
# Returns the entities to be granted as loot, as determined by `Context`.
# Fails if a loot selection cannot be made.
SelectLoot<public>(Context:loot_context)<transacts><decides>:[]entity
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SelectLoot on a custom loot_pool through the base type` → `n=2(a=1,b=1,other=0) seen: instigator=set owner=none`

## Example
```verse
using { /UnrealEngine.com/LootPools }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Roll(Pool:loot_pool, Opener:entity)<transacts>:void =
    Context := loot_context{Instigator := option{Opener}}
    if (Loot := Pool.SelectLoot[Context]):
        Print("loot: {Loot.Length}")
```
