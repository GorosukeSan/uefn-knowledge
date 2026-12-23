# fort_trace_weapon_component.SetMuzzleOffset

> Summary: fort_trace_weapon_component.SetMuzzleOffset
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Armory`

## Declaration
```verse
SetMuzzleOffset<native><public>(Val:(/Verse.org/SpatialMath:)transform):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetMuzzleOffset(transform of Forward 10) → read back MuzzleOffset.Translation → restore (outside / inside the scene)` → `offScene: default=(L=-67.512175,U=7.945437,F=0.000000) set=(L=0.000000,U=0.000000,F=10.000000) inScene: default=(L=-67.512175,U=7.945437,F=0.000000) set=(L=0.000000,U=0.000000,F=10.000000) `

## Example
```verse
using { /Fortnite.com/Armory }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }
using { /Verse.org/SceneGraph }

# 銃口の位置オフセットを`transform`で設定する。
setmuzzleoffset_example := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Comp := Entity.GetComponent[fort_trace_weapon_component]):
            Comp.SetMuzzleOffset(transform{})
```
