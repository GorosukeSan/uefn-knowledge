# fort_trace_weapon_component.SetAllowAimDownSightsDuringReload

> Summary: fort_trace_weapon_component.SetAllowAimDownSightsDuringReload
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Armory`

## Declaration
```verse
SetAllowAimDownSightsDuringReload<native><public>(Val:logic):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetAllowAimDownSightsDuringReload(inverted) → read back AllowAimDownSightsDuringReload → restore (outside / inside the scene)` → `offScene: default=1 toggled=0 inScene: default=1 toggled=0 `

## Example
```verse
using { /Fortnite.com/Armory }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# リロード中のADSを許可するかを`logic`で設定する。
setallowaimdownsightsduringreload_example := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Comp := Entity.GetComponent[fort_trace_weapon_component]):
            Comp.SetAllowAimDownSightsDuringReload(true)
```
