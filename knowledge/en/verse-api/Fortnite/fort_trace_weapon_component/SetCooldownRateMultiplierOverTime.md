# fort_trace_weapon_component.SetCooldownRateMultiplierOverTime

> Summary: fort_trace_weapon_component.SetCooldownRateMultiplierOverTime
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Armory`

## Declaration
```verse
SetCooldownRateMultiplierOverTime<native><public>(Val:float):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Verified (v44.00, in the editor; read back a typical value and a negative value in 2 states, outside and inside the scene): `SetCooldownRateMultiplierOverTime(2.5), (-1.0) → CooldownRateMultiplierOverTime (read back) → restore (outside / inside the scene)` → `offScene: default=1.000000 set2.5=2.500000 setNeg=0.000000 inScene: default=1.000000 set2.5=2.500000 setNeg=0.000000 `

## Specification (declarations)
- The `@editable_number` of that field is minimum 0.000000 and maximum 10.000000 (digest). How values outside this range passed to `SetCooldownRateMultiplierOverTime` are handled is not verified in the editor.

## Example
```verse
using { /Fortnite.com/Armory }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 時間経過によるクールダウン速度の倍率を`float`で設定する。
setcooldownratemultiplierovertime_example := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Comp := Entity.GetComponent[fort_trace_weapon_component]):
            Comp.SetCooldownRateMultiplierOverTime(1.0)
```
