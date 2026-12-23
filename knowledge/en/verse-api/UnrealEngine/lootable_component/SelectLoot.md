# lootable_component.SelectLoot

> Summary: Returns loot entities, as determined by `Instigator`. Fails if a loot selection cannot be made.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/LootPools`

## Declaration
```verse
# Returns loot entities, as determined by `Instigator`.
# Fails if a loot selection cannot be made.
SelectLoot<public>(Instigator:?entity)<transacts><decides>:[]entity
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SelectLoot[false] and GetComponent[lootable_component] with the lootable_component type` → `viaBaseType: n=2(a=1,b=1,other=0) seen: instigator=none owner=set | GetComponent[lootable_component]=found`

## Example
```verse
using { /UnrealEngine.com/LootPools }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Open(Chest:lootable_component, Opener:entity)<transacts>:void =
    if (Loot := Chest.SelectLoot[option{Opener}]):
        Print("loot: {Loot.Length}")
    else:
        Print("nothing dropped")
```
