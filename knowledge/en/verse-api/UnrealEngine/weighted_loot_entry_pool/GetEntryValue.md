# weighted_loot_entry_pool.GetEntryValue

> Summary: Returns the result of `Pool.SelectLoot`. Fails if `Pool.SelectLoot` fails.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/LootPools`

## Declaration
```verse
# Returns the result of `Pool.SelectLoot`.
# Fails if `Pool.SelectLoot` fails.
GetEntryValue<override>(Context:loot_context)<transacts><decides>:[]entity = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Behavior in the editor
- v44.00: `GetEntryValue with an entry_pool holding a self-made pool / the default entry_pool` → `direct=n=2(a=1,b=1,other=0) innerSeen: instigator=set owner=none | default=fail`

## Example
```verse
using { /UnrealEngine.com/LootPools }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

getentryvalue_example := class(weighted_loot_entry_pool):
    GetEntryValue<override>(Context:loot_context)<transacts><decides>:[]entity =
        (super:)GetEntryValue[Context]
```
