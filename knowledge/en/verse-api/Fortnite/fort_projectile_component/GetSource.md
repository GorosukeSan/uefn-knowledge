# fort_projectile_component.GetSource

> Summary: The entity this projectile originated from (e.g. the weapon/launcher or ability effect).
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Abilities`

## Declaration
```verse
# The entity this projectile originated from (e.g. the weapon/launcher or ability effect).
GetSource<native><public>()<transacts><decides>:entity
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Component defaults of projectile_template{} → SetSpeed(1000), SetRange(3000), SetGravity(0), SetLifetimeAfterStop(1) → read back → negative values → distance moved in 0.5 seconds after putting in the scene` → `default=600.000000,80000.000000,0.000000,5.000000 neg=-5.000000,-5.000000,-5.000000,-5.000000 set=1000.000000,3000.000000,0.000000,1.000000 moved0.5s=0.000000 after4.5s inScene=1 moved=0.000000 instigator=0 source=0`

## Example
```verse
using { /Fortnite.com/Abilities }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /UnrealEngine.com/Temporary/Diagnostics }

# このプロジェクタイルの発生元（武器・ランチャー・アビリティ効果など）の`entity`を返す。
getsource_example := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Comp := Entity.GetComponent[fort_projectile_component]):
            if (Result := Comp.GetSource[]):
                Print("GetSource で値が取れた")
            else:
                Print("GetSource が失敗した")
```
