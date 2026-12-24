# fort_projectile_component

> Summary: Sets the speed, gravity and range of a flying projectile and tells you when it hits.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Abilities`

## When to use it
Use it for projectiles you can see in flight, such as fireballs and thrown bombs. Guns that hit instantly use [fort_trace_weapon_component](../fort_trace_weapon_component/README.md).

Three things work together: [projectile_template](../projectile_template/README.md) is the base of the projectile prefab, this component decides its motion, and the ability part [fort_ability_projectile_point](../fort_ability_projectile_point/README.md) launches it.

## How to use it
Put this on the projectile's entity to react to impacts. Here it checks what was hit and who fired.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Abilities }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

impact_report_component := class<final_super>(component):

    OnSimulate<override>()<suspends>:void =
        if (Projectile := Entity.GetComponent[fort_projectile_component]):
            Result := Projectile.OnImpactEvent.Await()
            if (Result.HitEntity?):
                Print("Hit an entity")
            else:
                Print("Hit the terrain")
            if (Shooter := Projectile.GetInstigator[], Shooter = Result.HitEntity?):
                Print("Hit the shooter")
```

## Behavior and notes
It does not fly just by being placed in the scene. After 0.5 seconds its position had not changed, and it was still there after 4.5 seconds (v44.00). You need the ability part to launch it.

`GetInstigator[]` and `GetSource[]` fail for projectiles not fired by an ability. Check them inside an `if`, as here.

The initial values were speed 600, range 80000, gravity 0, and 5 seconds until it disappears after stopping (v44.00). Set `Gravity` if you want an arc.

Negative values passed to the `Set...` functions were stored as they were, not clamped to 0 (v44.00). Apply your own lower limit to computed values.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4200}
# The base projectile component defining its behavior.
fort_projectile_component<native><public> := class<final_super>(component):
    # The entity that fired this projectile.
    GetInstigator<native><public>()<transacts><decides>:entity

    # The entity this projectile originated from (e.g. the weapon/launcher or ability effect).
    GetSource<native><public>()<transacts><decides>:entity

    @editable_number(float) {MinValue := option {0.000000}}
    # Speed the projectile travels (cm/s).
    var<private> Speed<native><public>:float = external {}

    SetSpeed<native><public>(Val:float):void

    @editable_number(float) {MinValue := option {0.000000}}
    # Distance before the projectile is cleared from the scene (cm).
    var<private> Range<native><public>:float = external {}

    SetRange<native><public>(Val:float):void

    @editable_number(float) {}
    # Fall rate (cm/s^2). 0 = no gravity.
    var<private> Gravity<native><public>:float = external {}

    SetGravity<native><public>(Val:float):void

    @editable_number(float) {MinValue := option {0.000000}}
    # How long (seconds) the projectile stays in the world after it stops before it despawns.
    var<private> LifetimeAfterStop<native><public>:float = external {}

    SetLifetimeAfterStop<native><public>(Val:float):void

    # Method to tell the component a collision happened
    HandleCollision<native><public>(Result:projectile_impact_result):void

    # Event that is signaled upon impact
    OnImpactEvent<native><final><public>:listenable(projectile_impact_result) = external {}
```

- `@available {MinUploadedAtFNVersion := 4200}` (usable in projects uploaded with v42.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Speed` | `float` | Flight speed, in cm per second. |
| `Range` | `float` | How far it flies before disappearing, in cm. |
| `Gravity` | `float` | How strongly it falls. With 0 it flies straight. |
| `LifetimeAfterStop` | `float` | Seconds before it disappears after stopping. |
| `OnImpactEvent` | `listenable(projectile_impact_result)` | Fires with a [projectile_impact_result](../projectile_impact_result/README.md) when it hits something. |

## Functions
| Function | Description |
| --- | --- |
| `GetInstigator` | Returns the entity that fired it. |
| `GetSource` | Returns the entity of the weapon or ability it came from. |
| `SetSpeed` | Changes the speed. |
| `SetRange` | Changes the range. |
| `SetGravity` | Changes the gravity. |
| `SetLifetimeAfterStop` | Changes how long it stays after stopping. |
| `HandleCollision` | Reports an impact yourself. The result you pass arrived once on `OnImpactEvent` as it was (v44.00). |
