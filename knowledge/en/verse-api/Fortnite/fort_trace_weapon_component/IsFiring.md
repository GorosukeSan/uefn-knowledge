# fort_trace_weapon_component.IsFiring

> Summary: Fails if the weapon is not currently firing. Note that this could fail even if 'BeginFire' was called when the weapon is reloading for example.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Armory`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Fails if the weapon is not currently firing. Note that this could fail even if 'BeginFire' was called when the weapon is reloading for example.
IsFiring<native><public>()<decides><reads>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Behavior in the editor
- Partially verified (v43.12, in the editor): `IsFiring and Set... on the fort_trace_weapon_component of a weapon entity` → `no trace weapon component`
- Partially verified (v44.00, in the editor): `IsFiring → BeginFire → 0.2 seconds → IsFiring → EndFire → IsFiring (no owner, outside / inside the scene)` → `offScene: firing0=0 afterBegin=0 afterEnd=0 inScene: firing0=0 afterBegin=0 afterEnd=0` (on a weapon with no owner, IsFiring does not succeed even after BeginFire)

## Example
```verse
using { /Fortnite.com/Armory }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 撃っている最中なら成功。
isfiring_example := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Comp := Entity.GetComponent[fort_trace_weapon_component]):
            if (Comp.IsFiring[]):
                Print("IsFiring が成功した")
            else:
                Print("IsFiring が失敗した")
```
