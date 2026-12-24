# fort_trace_weapon_component.SetFireRate

> Summary: fort_trace_weapon_component.SetFireRate
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Armory`

## Declaration
```verse
SetFireRate<native><public>(Val:float):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `SetFireRate(2.5), (-1.0) → FireRate (read back) → restore (outside / inside the scene)` → `offScene: default=3.900000 set2.5=2.500000 setNeg=0.000000 inScene: default=3.900000 set2.5=2.500000 setNeg=0.000000 `

## Specification (declarations)
- The `@editable_number` of that field is minimum 0.000000 and maximum 25.000000 (digest).

## Example
```verse
using { /Fortnite.com/Armory }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Sets the weapon fire rate as a `float`.
setfirerate_example := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Comp := Entity.GetComponent[fort_trace_weapon_component]):
            Comp.SetFireRate(1.0)
```
