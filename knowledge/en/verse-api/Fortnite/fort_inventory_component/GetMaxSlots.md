# fort_inventory_component.GetMaxSlots

> Summary: Returns the total number of slots in this inventory.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Itemization`

## Declaration
```verse
# Returns the total number of slots in this inventory.
GetMaxSlots<native><public>()<decides><reads>:int
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior summary
- Defaults of v44.00: weapon hotbar 5, untyped fort 30, building 4, harvesting 1. Currency, materials, ammo, traps and the other untyped fort fail (verified (v44.00, in the editor): 2 sessions).
- There is a record in v43.12 of GetMaxSlots of the player's fort_inventory_component failing (it is not known which kind it was called on).

## Behavior in the editor
- Partially verified (v43.12, in the editor): `GetMaxSlots of the player's fort_inventory_component` → `fail(no limit?)`
- Partially verified (v44.00, in the editor): `Line up GetMaxSlots (number of slots) and the current number of items` → ` fort(other)=30/1 build=4/4 harvest=1/1 weapon=5/0 currencies=fail/0 resources=fail/0 ammo=fail/0 fort(other)=fail/0 trap=fail/0`
- Partially verified (v44.00, in the editor): `AddItem to the full harvesting tool slot (1/1) (is it refused when full?)` → `harvestFull(1/1) add=error slots=1`
- Partially verified (v44.00, in the editor): `Default GetMaxSlots of the weapon hotbar and the number currently in it` → `weaponDefault=5 items=0`

## Example
```verse
using { /Fortnite.com/Itemization }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /UnrealEngine.com/Temporary/Diagnostics }

# Fortnite のインベントリの最大スロット数。上限なしなら失敗。
getmaxslots_example := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Comp := Entity.GetComponent[fort_inventory_component]):
            if (Value := Comp.GetMaxSlots[]):
                Print("GetMaxSlots の結果: {Value}")
            else:
                Print("GetMaxSlots が失敗した")
```
