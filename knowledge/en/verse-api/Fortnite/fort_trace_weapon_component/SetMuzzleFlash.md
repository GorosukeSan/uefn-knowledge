# fort_trace_weapon_component.SetMuzzleFlash

> Summary: fort_trace_weapon_component.SetMuzzleFlash
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Armory`

## Declaration
```verse
SetMuzzleFlash<native><public>(Val:?particle_system):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `SetMuzzleFlash(false) → read back MuzzleFlash → restore (outside / inside the scene)` → `offScene: default=1 setFalse=0 inScene: default=1 setFalse=0 `

## Example
```verse
using { /Fortnite.com/Armory }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Sets the `?particle_system` used for the muzzle flash effect.
setmuzzleflash_example := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Comp := Entity.GetComponent[fort_trace_weapon_component]):
            Comp.SetMuzzleFlash(false)
```
