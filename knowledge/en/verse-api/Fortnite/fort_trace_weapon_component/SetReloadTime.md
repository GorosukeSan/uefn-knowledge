# fort_trace_weapon_component.SetReloadTime

> Summary: fort_trace_weapon_component.SetReloadTime
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Armory`

## Declaration
```verse
SetReloadTime<native><public>(Val:float):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `SetReloadTime(2.5), (-1.0) → ReloadTime (read back) → restore (outside / inside the scene)` → `offScene: default=2.530000 set2.5=2.500000 setNeg=0.000000 inScene: default=2.530000 set2.5=2.500000 setNeg=0.000000 `

## Specification (declarations)
- The `@editable_number` of that field is minimum 0.000000 and maximum 10.000000 (digest).

## Example
```verse
using { /Fortnite.com/Armory }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Sets the reload time as a `float`.
setreloadtime_example := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Comp := Entity.GetComponent[fort_trace_weapon_component]):
            Comp.SetReloadTime(1.0)
```
