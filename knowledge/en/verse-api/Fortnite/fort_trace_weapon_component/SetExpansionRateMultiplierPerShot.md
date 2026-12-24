# fort_trace_weapon_component.SetExpansionRateMultiplierPerShot

> Summary: fort_trace_weapon_component.SetExpansionRateMultiplierPerShot
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Armory`

## Declaration
```verse
SetExpansionRateMultiplierPerShot<native><public>(Val:float):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `SetExpansionRateMultiplierPerShot(2.5), (-1.0) → ExpansionRateMultiplierPerShot (read back) → restore (outside / inside the scene)` → `offScene: default=1.000000 set2.5=2.500000 setNeg=0.000000 inScene: default=1.000000 set2.5=2.500000 setNeg=0.000000 `

## Specification (declarations)
- The `@editable_number` of that field is minimum 0.000000 and maximum 10.000000 (digest).

## Example
```verse
using { /Fortnite.com/Armory }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Sets the per-shot spread expansion rate multiplier as a `float`.
setexpansionratemultiplierpershot_example := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Comp := Entity.GetComponent[fort_trace_weapon_component]):
            Comp.SetExpansionRateMultiplierPerShot(1.0)
```
