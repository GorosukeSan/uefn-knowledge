# fort_trace_weapon_component.SetReloadEndSound

> Summary: fort_trace_weapon_component.SetReloadEndSound
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Armory`

## Declaration
```verse
SetReloadEndSound<native><public>(Val:[]sound_wave):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetReloadEndSound(array{}) → read back ReloadEndSound.Length → restore (outside / inside the scene)` → `offScene: defaultLen=1 setEmptyLen=0 restoredLen=1 inScene: defaultLen=1 setEmptyLen=0 restoredLen=1 `

## Example
```verse
using { /Fortnite.com/Armory }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# リロード終了時に鳴らす`sound_wave`の配列を設定する。
setreloadendsound_example := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Comp := Entity.GetComponent[fort_trace_weapon_component]):
            Comp.SetReloadEndSound(array{})
```
