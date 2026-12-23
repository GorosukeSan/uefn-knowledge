# weighted_loot_entry.GetEntryValue

> Summary: Instantiates and returns a set of entities when this entry is selected. Override per new entry type. Fails if no loot can be produced.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/LootPools`

## Declaration
```verse
# Instantiates and returns a set of entities when this entry is selected. Override per new entry type.
# Fails if no loot can be produced.
GetEntryValue<protected>(Context:loot_context)<transacts><decides>:[]entity
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `<protected>`: can be called only from inside a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetEntryValue of an entry that directly inherits weighted_loot_entry, and a pool that draws it twice` → `direct=n=1(a=0,b=1,other=0) viaPool=n=2(a=0,b=2,other=0)`

## Example
```verse
using { /UnrealEngine.com/LootPools }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

getentryvalue_example := class<abstract>(weighted_loot_entry):
    # 何を出すかを決める。ここでは何も出さない
    GetEntryValue<override>(Context:loot_context)<transacts><decides>:[]entity =
        array{}
```
