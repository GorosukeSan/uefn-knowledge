# fort_trace_weapon_component.SetDamage

> Summary: fort_trace_weapon_component.SetDamage
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Armory`

## Declaration
```verse
SetDamage<native><public>(Val:float):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Verified (v44.00, in the editor; read back a typical value and a negative value in 2 states, outside and inside the scene): `SetDamage(2.5), (-1.0) → Damage (read back) → restore (outside / inside the scene)` → `offScene: default=35.000000 set2.5=2.500000 setNeg=0.000000 inScene: default=35.000000 set2.5=2.500000 setNeg=0.000000 `

## Specification (declarations)
- The `@editable_number` of that field is minimum 0.000000 and maximum 1000.000000 (digest). How values outside this range passed to `SetDamage` are handled is not verified in the editor.

## Example
```verse
using { /Fortnite.com/Armory }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 武器のダメージ量を`float`で設定する。
setdamage_example := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Comp := Entity.GetComponent[fort_trace_weapon_component]):
            Comp.SetDamage(1.0)
```
