# fort_trace_weapon_component.SetShotAmmoCost

> Summary: fort_trace_weapon_component.SetShotAmmoCost
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Armory`

## Declaration
```verse
SetShotAmmoCost<native><public>(Val:int):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `SetShotAmmoCost(7), (-3) → ShotAmmoCost (read back) → restore (outside / inside the scene)` → `offScene: default=1 set7=7 setNeg=0 inScene: default=1 set7=7 setNeg=0 `

## Specification (declarations)
- The `@editable_number` of that field is minimum 0 and maximum 10 (digest).

## Example
```verse
using { /Fortnite.com/Armory }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Sets the ammo consumed per shot as an `int`.
setshotammocost_example := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Comp := Entity.GetComponent[fort_trace_weapon_component]):
            Comp.SetShotAmmoCost(1)
```
