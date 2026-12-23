# fort_trace_weapon_component.BeginFire

> Summary: Begins firing the weapon, as if the wielder had pressed the fire input and kept holding it.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Armory`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Begins firing the weapon, as if the wielder had pressed the fire input and kept holding it.
BeginFire<native><public>():void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `IsFiring → BeginFire → 0.2 seconds → IsFiring → EndFire → IsFiring (no owner, outside / inside the scene)` → `offScene: firing0=0 afterBegin=0 afterEnd=0 inScene: firing0=0 afterBegin=0 afterEnd=0 `

## Example
```verse
using { /Fortnite.com/Armory }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 武器の発射を開始する。使用者が発射入力を押し続けた状態と同じ。
beginfire_example := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Comp := Entity.GetComponent[fort_trace_weapon_component]):
            Comp.BeginFire()
```
