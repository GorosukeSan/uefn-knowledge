# fort_trace_weapon_component.SetMagazineCapacity

> Summary: fort_trace_weapon_component.SetMagazineCapacity
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Armory`

## Declaration
```verse
SetMagazineCapacity<native><public>(Val:int):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `SetMagazineCapacity(7), (-3) → MagazineCapacity (read back) → restore (outside / inside the scene)` → `offScene: default=25 set7=7 setNeg=1 inScene: default=25 set7=7 setNeg=1 `

## Specification (declarations)
- The `@editable_number` of that field is minimum 1 and maximum 1000 (digest).

## Example
```verse
using { /Fortnite.com/Armory }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Sets the magazine capacity as an `int`.
setmagazinecapacity_example := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Comp := Entity.GetComponent[fort_trace_weapon_component]):
            Comp.SetMagazineCapacity(1)
```
