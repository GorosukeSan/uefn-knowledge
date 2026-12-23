# fort_weapon_component.OnAddedToScene

> Summary: fort_weapon_component.OnAddedToScene
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Armory`

## Declaration
```verse
OnAddedToScene<native><override>():void
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Put pistol_template{} in the scene → remove → put in again: IsInScene, IsSimulating, IsHolstered` → `before=000 in=110 out=000 again=110 (inScene,simulating,holstered)`

## Example
```verse
using { /Fortnite.com/Armory }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# シーンに追加されたときに呼ばれるオーバーライド。
onaddedtoscene_example := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Comp := Entity.GetComponent[fort_weapon_component]):
            Comp.OnAddedToScene()
```
