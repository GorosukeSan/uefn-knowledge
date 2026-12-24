# fort_trace_weapon_component.EndFire

> Summary: Ends firing the weapon, as if the wielder had released the fire input.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Armory`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Ends firing the weapon, as if the wielder had released the fire input.
EndFire<native><public>():void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Behavior in the editor
- v44.00: `IsFiring → BeginFire → 0.2 seconds → IsFiring → EndFire → IsFiring (no owner, outside / inside the scene)` → `offScene: firing0=0 afterBegin=0 afterEnd=0 inScene: firing0=0 afterBegin=0 afterEnd=0` (on a weapon with no owner, IsFiring does not succeed even after BeginFire)

## Example
```verse
using { /Fortnite.com/Armory }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Stops firing the weapon. Same as the user releasing the fire input.
endfire_example := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Comp := Entity.GetComponent[fort_trace_weapon_component]):
            Comp.EndFire()
```
