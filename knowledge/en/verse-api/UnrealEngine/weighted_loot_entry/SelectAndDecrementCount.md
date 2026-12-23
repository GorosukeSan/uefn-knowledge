# weighted_loot_entry.SelectAndDecrementCount

> Summary: Selects this entry and returns its loot, counting the selection against `MaxSelectionCount`. Fails if this entry has no selections remaining. `GetEntryValue` failing returns an empty array.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/LootPools`

## Declaration
```verse
# Selects this entry and returns its loot, counting the selection against `MaxSelectionCount`.
# Fails if this entry has no selections remaining. `GetEntryValue` failing returns an empty array.
SelectAndDecrementCount<final><public>(Context:loot_context)<transacts><decides>:[]entity = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `<final>`: cannot be overridden in a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SelectAndDecrementCount x2 with MaxSelectionCount 1 and an unlimited entry` → `max1: first=n=1(a=1,b=0,other=0) second=fail | unlimited: first=n=1(a=1,b=0,other=0) second=n=1(a=1,b=0,other=0)`

## Example
```verse
using { /UnrealEngine.com/LootPools }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Draw(Entry:weighted_loot_entry, Context:loot_context)<transacts>:void =
    # MaxSelectionCount があれば、選ばれるたびに残りが減る
    if (Loot := Entry.SelectAndDecrementCount[Context]):
        Print("drawn: {Loot.Length}")
```
