# fort_trace_weapon_component.SetReloadStartSound

> Summary: fort_trace_weapon_component.SetReloadStartSound
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Armory`

## Declaration
```verse
SetReloadStartSound<native><public>(Val:[]sound_wave):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `SetReloadStartSound(array{}) → read back ReloadStartSound.Length → restore (outside / inside the scene)` → `offScene: defaultLen=1 setEmptyLen=0 restoredLen=1 inScene: defaultLen=1 setEmptyLen=0 restoredLen=1 `

## Example
```verse
using { /Fortnite.com/Armory }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Sets the array of `sound_wave`s played when a reload starts.
setreloadstartsound_example := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Comp := Entity.GetComponent[fort_trace_weapon_component]):
            Comp.SetReloadStartSound(array{})
```
