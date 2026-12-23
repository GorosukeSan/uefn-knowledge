# fort_inventory_weapon_hotbar_component.SetMaxSlots

> Summary: Sets the total number of slots.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Itemization`

## Declaration
```verse
# Sets the total number of slots.
SetMaxSlots<native><public>(InNumSlots:int):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior summary
- The number actually held also matches the slots: 5 items with the default 5 slots, 10 with 10 slots, 20 with 20 slots, and AddItem beyond that errors (verified (v44.00, in the editor): 2 ways, read-back and actual count).
- The HUD hotbar still showed 5 slots even with 10 slots (1 screenshot). Items 6 to 10 cannot be selected with the mouse wheel or number keys (checked by a person on the play screen). Selecting them needs Verse `item_component.Equip` or your own UI.

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetMaxSlots(3 / 0 / -1) of the weapon hotbar → GetMaxSlots, restore` → `old=5 set3=3 set0=0 setMinus1=0 restored=5`
- Partially verified (v44.00, in the editor): `Make the weapon hotbar 1 slot and AddItem 2 assault rifles (is the second refused?)` → `max1: first=ok second=error secondWhere=none`
- Partially verified (v44.00, in the editor): `Put in 2, then SetMaxSlots(1) (do the items stay?) and CanAddItem` → `2itemsThenMax1: itemsKept=1 canAddMore=ok`
- Partially verified (v44.00, in the editor): `SetMaxSlots(6 to 12, 15, 20, 100, 1000, 0, -5) → read back GetMaxSlots` → `set->get: 6->6 7->7 8->8 9->9 10->10 11->11 12->12 15->15 20->20 100->100 1000->1000 0->0 -5->0 restored=5`
- Partially verified (v44.00, in the editor): `Make 10 slots and AddItem assault rifles one at a time 12 times (how many go in?)` → `max10 add12: adds=ooooooooooxx ok=10 items=10`
- Partially verified (v44.00, in the editor): `For comparison, AddItem 7 times with the default slots` → `defaultSlots=5 add7: adds=oooooxx ok=5 items=5`
- Partially verified (v44.00, in the editor): `Make 10 slots and AddItemDistribute 12 times from the player's root inventory (where do they go?)` → `max10 rootDistribute12: o:weapon o:weapon o:weapon o:weapon o:weapon o:weapon o:weapon o:weapon o:weapon o:weapon x:none x:none  weaponItemsBeforeCleanup? after=0`
- Partially verified (v44.00, in the editor): `Put 10 items in 10 slots and Equip the 10th` → `max10 fill: adds=oooooooooo ok=10 items=10 equip10th: ok isEquipped=t equipped=1`
- Partially verified (v44.00, in the editor): `Put in 10, then SetMaxSlots(6) (what happens to the 4 that were in?)` → `10 items then SetMaxSlots(6): items=6 slots=5 where=[weapon weapon weapon weapon weapon weapon world world world world ] canAddMore=ok`
- Partially verified (v44.00, in the editor): `Make 20 slots and AddItem 22 times (slots beyond 10)` → `max20 add22: adds=ooooooooooooooooooooxx ok=20 items=20`
- Partially verified (v44.00, in the editor): `Leave 10 slots with 10 items (for checking the HUD; not cleaned up)` → `left for HUD: slots=10 adds=oooooooooo ok=10 items=10`
- Partially verified (v44.00, in the editor): `10 assault rifles after SetMaxSlots(10) → the screen, and the index (from 0) equipped by ApplyInput One to Zero and MouseScrollDown 11 times` → `items=10`

## Example
```verse
using { /Fortnite.com/Itemization }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 武器ホットバーのスロット総数を設定する。
setmaxslots_example := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Comp := Entity.GetComponent[fort_inventory_weapon_hotbar_component]):
            Comp.SetMaxSlots(1)
```
