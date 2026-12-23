# weighted_loot_entry_item.GetEntryValue

> Summary: Returns an array containing one new instance of `EntityType`, constructed with default values.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/LootPools`

## Declaration
```verse
# Returns an array containing one new instance of `EntityType`, constructed with default values.
GetEntryValue<override>(Context:loot_context)<transacts><decides>:[]entity = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Behavior summary
- `@experimental` (v44.00).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetEntryValue with EntityType := p36_loot_b / the default EntityType` → `direct=n=1(a=0,b=1,other=0) default=n=1(a=0,b=0,other=1)`

## Example
```verse
using { /UnrealEngine.com/LootPools }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

getentryvalue_example := class(weighted_loot_entry_item):
    GetEntryValue<override>(Context:loot_context)<transacts><decides>:[]entity =
        (super:)GetEntryValue[Context]
```
