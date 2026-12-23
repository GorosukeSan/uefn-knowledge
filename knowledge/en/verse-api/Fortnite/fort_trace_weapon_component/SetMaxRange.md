# fort_trace_weapon_component.SetMaxRange

> Summary: fort_trace_weapon_component.SetMaxRange
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Armory`

## Declaration
```verse
SetMaxRange<native><public>(Val:float):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Verified (v44.00, in the editor; read back a typical value and a negative value in 2 states, outside and inside the scene): `SetMaxRange(2.5), (-1.0) → MaxRange (read back) → restore (outside / inside the scene)` → `offScene: default=27500.000000 set2.5=2.500000 setNeg=0.000000 inScene: default=27500.000000 set2.5=2.500000 setNeg=0.000000 `

## Example
```verse
using { /Fortnite.com/Armory }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 武器の最大射程を`float`で設定する。
setmaxrange_example := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Comp := Entity.GetComponent[fort_trace_weapon_component]):
            Comp.SetMaxRange(1.0)
```
