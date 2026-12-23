# fort_trace_weapon_component.SetAllowAimDownSightsInAir

> Summary: fort_trace_weapon_component.SetAllowAimDownSightsInAir
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Armory`

## Declaration
```verse
SetAllowAimDownSightsInAir<native><public>(Val:logic):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetAllowAimDownSightsInAir(inverted) → read back AllowAimDownSightsInAir → restore (outside / inside the scene)` → `offScene: default=0 toggled=1 inScene: default=0 toggled=1 `

## Example
```verse
using { /Fortnite.com/Armory }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 空中でのADSを許可するかを`logic`で設定する。
setallowaimdownsightsinair_example := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Comp := Entity.GetComponent[fort_trace_weapon_component]):
            Comp.SetAllowAimDownSightsInAir(true)
```
