# fort_trace_weapon_component.SetWeaponFireSound

> Summary: fort_trace_weapon_component.SetWeaponFireSound
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Armory`

## Declaration
```verse
SetWeaponFireSound<native><public>(Val:[]sound_wave):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `SetWeaponFireSound(array{}) → read back WeaponFireSound.Length → restore (outside / inside the scene)` → `offScene: defaultLen=3 setEmptyLen=0 restoredLen=3 inScene: defaultLen=3 setEmptyLen=0 restoredLen=3 `

## Example
```verse
using { /Fortnite.com/Armory }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Sets the array of `sound_wave`s played when firing.
setweaponfiresound_example := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Comp := Entity.GetComponent[fort_trace_weapon_component]):
            Comp.SetWeaponFireSound(array{})
```
