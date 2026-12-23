# fort_multi_trace_weapon_component.SetBulletsPerShot

> Summary: fort_multi_trace_weapon_component.SetBulletsPerShot
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Armory`

## Declaration
```verse
SetBulletsPerShot<native><public>(Val:int):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Default BulletsPerShot of shotgun_template{} → Set 5, 0, -3, 50 → read back → restore` → `default=12 set5=5 set0=1 set-3=1 set50=20 restored=12`

## Specification (declarations)
- The `@editable_number` of that field is minimum 1 and maximum 20 (digest). How values outside this range passed to `SetBulletsPerShot` are handled is not verified in the editor.

## Example
```verse
using { /Fortnite.com/Armory }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 1回の射撃で発射される弾数を設定する。
setbulletspershot_example := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Comp := Entity.GetComponent[fort_multi_trace_weapon_component]):
            Comp.SetBulletsPerShot(1)
```
