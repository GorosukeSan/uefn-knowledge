# fort_trace_weapon_component.SetEjectionPortOffset

> Summary: fort_trace_weapon_component.SetEjectionPortOffset
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Armory`

## Declaration
```verse
SetEjectionPortOffset<native><public>(Val:(/Verse.org/SpatialMath:)transform):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetEjectionPortOffset(transform of Forward 10) → read back EjectionPortOffset.Translation → restore (outside / inside the scene)` → `offScene: default=(L=-20.290310,U=9.467816,F=0.000000) set=(L=0.000000,U=0.000000,F=10.000000) inScene: default=(L=-20.290310,U=9.467816,F=0.000000) set=(L=0.000000,U=0.000000,F=10.000000) `

## Example
```verse
using { /Fortnite.com/Armory }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }
using { /Verse.org/SceneGraph }

# 排莢口の位置オフセットを`transform`で設定する。
setejectionportoffset_example := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Comp := Entity.GetComponent[fort_trace_weapon_component]):
            Comp.SetEjectionPortOffset(transform{})
```
