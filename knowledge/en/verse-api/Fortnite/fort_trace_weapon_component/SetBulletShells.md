# fort_trace_weapon_component.SetBulletShells

> Summary: fort_trace_weapon_component.SetBulletShells
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Armory`

## Declaration
```verse
SetBulletShells<native><public>(Val:?particle_system):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetBulletShells(false) → read back BulletShells → restore (outside / inside the scene)` → `offScene: default=1 setFalse=0 inScene: default=1 setFalse=0 `

## Example
```verse
using { /Fortnite.com/Armory }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 薬莢の演出に使う`?particle_system`を設定する。
setbulletshells_example := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Comp := Entity.GetComponent[fort_trace_weapon_component]):
            Comp.SetBulletShells(false)
```
