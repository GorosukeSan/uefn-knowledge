# fort_projectile_component.SetLifetimeAfterStop

> Summary: fort_projectile_component.SetLifetimeAfterStop
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Abilities`

## Declaration
```verse
SetLifetimeAfterStop<native><public>(Val:float):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Component defaults of projectile_template{} → SetSpeed(1000), SetRange(3000), SetGravity(0), SetLifetimeAfterStop(1) → read back → negative values → distance moved in 0.5 seconds after putting in the scene` → `default=600.000000,80000.000000,0.000000,5.000000 neg=-5.000000,-5.000000,-5.000000,-5.000000 set=1000.000000,3000.000000,0.000000,1.000000 moved0.5s=0.000000 after4.5s inScene=1 moved=0.000000 instigator=0 source=0`

## Example
```verse
using { /Fortnite.com/Abilities }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# プロジェクタイルが停止した後に残る寿命を`float`で設定する。
setlifetimeafterstop_example := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Comp := Entity.GetComponent[fort_projectile_component]):
            Comp.SetLifetimeAfterStop(1.0)
```
