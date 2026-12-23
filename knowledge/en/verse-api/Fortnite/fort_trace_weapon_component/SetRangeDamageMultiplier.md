# fort_trace_weapon_component.SetRangeDamageMultiplier

> Summary: fort_trace_weapon_component.SetRangeDamageMultiplier
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Armory`

## Declaration
```verse
SetRangeDamageMultiplier<native><public>(Val:[]fort_range_damage_multiplier):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetRangeDamageMultiplier(array{}) → RangeDamageMultiplier.Length → restore (outside / inside the scene)` → `offScene: defaultLen=5 setEmptyLen=0 inScene: defaultLen=5 setEmptyLen=0 `

## Example
```verse
using { /Fortnite.com/Armory }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 距離に応じたダメージ倍率`fort_range_damage_multiplier`の配列を設定する。
setrangedamagemultiplier_example := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Comp := Entity.GetComponent[fort_trace_weapon_component]):
            Comp.SetRangeDamageMultiplier(array{})
```
