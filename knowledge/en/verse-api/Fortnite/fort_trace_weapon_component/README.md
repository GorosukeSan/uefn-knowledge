# fort_trace_weapon_component

> Summary: Holds every property of a gun. You can change its power, fire rate, magazine, spread and even sounds during play.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Armory`

## When to use it
Use it to set your own balance before handing out a weapon, to raise damage at an upgrade station, or to separate rarities. `pistol_template` and `assault_rifle_template` have it from the start.

Read a value as `Damage`, and change it with a function named `Set` plus the name, such as `SetDamage(50.0)`. You cannot use `set` on it directly.

## How to use it
This device strengthens a pistol before giving it.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Armory }
using { /Fortnite.com/Devices }
using { /Fortnite.com/Itemization }
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

strong_pistol_device := class(creative_device):

    @editable
    Button:button_device = button_device{}

    @editable
    Damage:float = 60.0

    @editable
    MagazineCapacity:int = 6

    OnBegin<override>()<suspends>:void =
        Subscription := Button.InteractedWithEvent.Subscribe(OnPressed)
        defer:
            Subscription.Cancel()
        Sleep(Inf)

    OnPressed(Agent:agent):void =
        for (Hotbar : Agent.FindDescendantComponents(fort_inventory_weapon_hotbar_component)):
            Added := Hotbar.AddItem(MakePistol())
            if (Added.GetError[]):
                Print("No free slot")

    MakePistol():entity =
        Pistol := pistol_template{}
        if (Weapon := Pistol.GetComponent[fort_trace_weapon_component]):
            Weapon.SetDamage(Damage)
            Weapon.SetMagazineCapacity(MagazineCapacity)
            Weapon.SetReloadTime(1.0)
            # Double up close, half at a distance
            Weapon.SetRangeDamageMultiplier(array:
                fort_range_damage_multiplier{Range := 0.0, DamageMultiplier := 2.0}
                fort_range_damage_multiplier{Range := 5000.0, DamageMultiplier := 0.5}
            )
        Pistol
```

The settings worked the same before and after the weapon entered the scene (v44.00). To upgrade a weapon already given out, search its owner with `FindDescendantComponents(fort_trace_weapon_component)`.

## Behavior and notes
Not every Fortnite weapon has it. The individual assault rifle classes did not (v43.12), so handle a failing `GetComponent`.

The `Set...` functions cannot be rolled back, so you cannot call them in an `if` condition or a `<transacts>` function. Out-of-range values were clamped: negative floats to 0, `MagazineCapacity` to 1 and `ShotAmmoCost` to 0 (v44.00).

`BeginFire` acts as if the owner held down the fire button. On a weapon with no owner it did not fire, and `IsFiring[]` kept failing (v44.00), so a weapon that is only placed did not work as a turret.

`IsFiring[]` checks whether the weapon is really firing, so it can fail after `BeginFire`, for example during a reload.

## Declaration
```verse
# The component on weapons entities like pistols and assault rifles for tweaking weapon properties
fort_trace_weapon_component<native><public> := class<internal>(fort_weapon_component):
    OnRemovingFromScene<native><override>():void

    @available {MinUploadedAtFNVersion := 4300}
    # Begins firing the weapon, as if the wielder had pressed the fire input and kept holding it.
    BeginFire<native><public>():void

    @available {MinUploadedAtFNVersion := 4300}
    # Ends firing the weapon, as if the wielder had released the fire input.
    EndFire<native><public>():void

    @available {MinUploadedAtFNVersion := 4300}
    # Fails if the weapon is not currently firing. Note that this could fail even if 'BeginFire' was called when the weapon is reloading for example.
    IsFiring<native><public>()<decides><reads>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {1000.000000}}
    # The damage dealt by the weapon
    var<private> Damage<native><public>:float = external {}

    SetDamage<native><public>(Val:float):void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10.000000}}
    # The damage multiplier for the environment
    var<private> EnvironmentalDamageMultiplier<native><public>:float = external {}

    SetEnvironmentalDamageMultiplier<native><public>(Val:float):void

    @editable {}
    # Range based damage multiplier
    var<private> RangeDamageMultiplier<native><public>:[]fort_range_damage_multiplier = external {}

    SetRangeDamageMultiplier<native><public>(Val:[]fort_range_damage_multiplier):void

    @editable_number(float) {MinValue := option {0.000000}}
    # The max range of the weapon
    var<private> MaxRange<native><public>:float = external {}

    SetMaxRange<native><public>(Val:float):void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {25.000000}}
    # The fire rate of the weapon
    var<private> FireRate<native><public>:float = external {}

    SetFireRate<native><public>(Val:float):void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10.000000}}
    # The reload time of the weapon
    var<private> ReloadTime<native><public>:float = external {}

    SetReloadTime<native><public>(Val:float):void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10.000000}}
    # The multiplier that affects the weapon spread expansion per shot
    var<private> ExpansionRateMultiplierPerShot<native><public>:float = external {}

    SetExpansionRateMultiplierPerShot<native><public>(Val:float):void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10.000000}}
    # The multiplier that affects the weapon spread cooldown over time when not shooting
    var<private> CooldownRateMultiplierOverTime<native><public>:float = external {}

    SetCooldownRateMultiplierOverTime<native><public>(Val:float):void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10.000000}}
    # The multiplier that affects the weapon spread while idle
    var<private> IdleSpreadMultiplier<native><public>:float = external {}

    SetIdleSpreadMultiplier<native><public>(Val:float):void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10.000000}}
    # The multiplier that affects the weapon spread while moving
    var<private> MovingSpreadMultiplier<native><public>:float = external {}

    SetMovingSpreadMultiplier<native><public>(Val:float):void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10.000000}}
    # The multiplier that affects the weapon spread while crouching
    var<private> CrouchingSpreadMultiplier<native><public>:float = external {}

    SetCrouchingSpreadMultiplier<native><public>(Val:float):void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10.000000}}
    # The multiplier that affects the weapon spread while sliding
    var<private> SlidingSpreadMultiplier<native><public>:float = external {}

    SetSlidingSpreadMultiplier<native><public>(Val:float):void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10.000000}}
    # The multiplier that affects the weapon spread while sprinting
    var<private> SprintingSpreadMultiplier<native><public>:float = external {}

    SetSprintingSpreadMultiplier<native><public>(Val:float):void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10.000000}}
    # The multiplier that affects the weapon spread while aiming down sights
    var<private> AimDownSightSpreadMultiplier<native><public>:float = external {}

    SetAimDownSightSpreadMultiplier<native><public>(Val:float):void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10.000000}}
    # The multiplier that affects the recoil of the weapon
    var<private> RecoilMultiplier<native><public>:float = external {}

    SetRecoilMultiplier<native><public>(Val:float):void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10.000000}}
    # The multiplier that affects the recoil of the weapon when aiming down sights
    var<private> AimDownSightRecoilMultiplier<native><public>:float = external {}

    SetAimDownSightRecoilMultiplier<native><public>(Val:float):void

    @editable_number(int) {MinValue := option {1}; MaxValue := option {1000}}
    # The magazine size of the weapon
    var<private> MagazineCapacity<native><public>:int = external {}

    SetMagazineCapacity<native><public>(Val:int):void

    @editable_number(int) {MinValue := option {0}; MaxValue := option {10}}
    # The amount of ammo consumed per shot
    var<private> ShotAmmoCost<native><public>:int = external {}

    SetShotAmmoCost<native><public>(Val:int):void

    @editable {}
    # The transform by which to offset the weapon muzzle
    var<private> MuzzleOffset<native><public>:(/Verse.org/SpatialMath:)transform = external {}

    SetMuzzleOffset<native><public>(Val:(/Verse.org/SpatialMath:)transform):void

    @editable {}
    # The particle system to use for weapon muzzle flash
    var<private> MuzzleFlash<native><public>:?particle_system = external {}

    SetMuzzleFlash<native><public>(Val:?particle_system):void

    @editable {}
    # The particle system to use for weapon bullet tracers. The FX system's HitDistance parameter will update with impact distance or max range of the weapon.
    var<private> BulletTracer<native><public>:?particle_system = external {}

    SetBulletTracer<native><public>(Val:?particle_system):void

    @editable {}
    # The transform by which to offset the bullet shell ejection FX
    var<private> EjectionPortOffset<native><public>:(/Verse.org/SpatialMath:)transform = external {}

    SetEjectionPortOffset<native><public>(Val:(/Verse.org/SpatialMath:)transform):void

    @editable {}
    # The particle system to use for weapon bullet shells
    var<private> BulletShells<native><public>:?particle_system = external {}

    SetBulletShells<native><public>(Val:?particle_system):void

    @editable {}
    # The sounds to use when firing the weapon
    var<private> WeaponFireSound<native><public>:[]sound_wave = external {}

    SetWeaponFireSound<native><public>(Val:[]sound_wave):void

    @editable {}
    # The sounds to use when equipping the weapon
    var<private> EquipSound<native><public>:[]sound_wave = external {}

    SetEquipSound<native><public>(Val:[]sound_wave):void

    @editable {}
    # The sounds to use when starting aiming down sights
    var<private> AimingDownSightsStartSound<native><public>:[]sound_wave = external {}

    SetAimingDownSightsStartSound<native><public>(Val:[]sound_wave):void

    @editable {}
    # The sounds to use when ending aiming down sights
    var<private> AimingDownSightsEndSound<native><public>:[]sound_wave = external {}

    SetAimingDownSightsEndSound<native><public>(Val:[]sound_wave):void

    @editable {}
    # The sounds to use when starting a reload
    var<private> ReloadStartSound<native><public>:[]sound_wave = external {}

    SetReloadStartSound<native><public>(Val:[]sound_wave):void

    @editable {}
    # The sounds to use when inserting a magazine during reload
    var<private> ReloadInsertSound<native><public>:[]sound_wave = external {}

    SetReloadInsertSound<native><public>(Val:[]sound_wave):void

    @editable {}
    # The sounds to use when finishing a reload
    var<private> ReloadEndSound<native><public>:[]sound_wave = external {}

    SetReloadEndSound<native><public>(Val:[]sound_wave):void

    @editable {}
    # The sounds to use when the weapon is out of ammo
    var<private> OutOfAmmoSound<native><public>:[]sound_wave = external {}

    SetOutOfAmmoSound<native><public>(Val:[]sound_wave):void

    @editable {}
    # Enable/Disable Aim Down Sights while in the air
    var<private> AllowAimDownSightsInAir<native><public>:logic = external {}

    SetAllowAimDownSightsInAir<native><public>(Val:logic):void

    @editable {}
    # Enable/Disable Aim Down Sights while the weapon is reloading
    var<private> AllowAimDownSightsDuringReload<native><public>:logic = external {}

    SetAllowAimDownSightsDuringReload<native><public>(Val:logic):void
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Damage` | `float` | Damage per bullet, 0 to 1000. 35 on `assault_rifle_template` (defaults in this table were measured on v44.00). |
| `EnvironmentalDamageMultiplier` | `float` | Damage multiplier against structures and the like. |
| `RangeDamageMultiplier` | `[]fort_range_damage_multiplier` | Damage multipliers by distance; `assault_rifle_template` has five steps ([fort_range_damage_multiplier](../fort_range_damage_multiplier/README.md)). |
| `MaxRange` | `float` | How far bullets reach, in cm. 27500 on `assault_rifle_template`. |
| `FireRate` | `float` | Fire rate, 0 to 25; larger is faster. 3.9 on `assault_rifle_template`. |
| `ReloadTime` | `float` | Reload time in seconds, 0 to 10. 2.53 on `assault_rifle_template`. |
| `MagazineCapacity` | `int` | Magazine size, 1 to 1000. 25 on `assault_rifle_template`. |
| `ShotAmmoCost` | `int` | Ammo used per shot, 0 to 10. 1 on `assault_rifle_template`. With 0 it never runs down. |
| `ExpansionRateMultiplierPerShot` | `float` | How fast the spread grows with each shot, as a multiplier. |
| `CooldownRateMultiplierOverTime` | `float` | How fast the spread recovers, as a multiplier. |
| `IdleSpreadMultiplier` | `float` | Spread multiplier while standing still, 0 to 10. |
| `MovingSpreadMultiplier` | `float` | Spread multiplier while moving. |
| `CrouchingSpreadMultiplier` | `float` | Spread multiplier while crouching. |
| `SlidingSpreadMultiplier` | `float` | Spread multiplier while sliding. |
| `SprintingSpreadMultiplier` | `float` | Spread multiplier while sprinting. |
| `AimDownSightSpreadMultiplier` | `float` | Spread multiplier while aiming down sights. |
| `RecoilMultiplier` | `float` | Recoil multiplier. The spread and recoil multipliers all range from 0 to 10 and are 1.0 on `assault_rifle_template`. |
| `AimDownSightRecoilMultiplier` | `float` | Recoil multiplier while aiming down sights. |
| `MuzzleOffset` | `(/Verse.org/SpatialMath:)transform` | Position of the muzzle. |
| `MuzzleFlash` | `?particle_system` | Muzzle flash. `false` removes it. |
| `BulletTracer` | `?particle_system` | Bullet trail. The asset's `HitDistance` parameter is updated with the impact distance or the maximum range of the weapon. |
| `EjectionPortOffset` | `(/Verse.org/SpatialMath:)transform` | Position where shells come out. |
| `BulletShells` | `?particle_system` | Shell particles. |
| `WeaponFireSound` | `[]sound_wave` | Firing sound. |
| `EquipSound` | `[]sound_wave` | Sound when equipped. |
| `AimingDownSightsStartSound` | `[]sound_wave` | Sound when starting to aim down sights. |
| `AimingDownSightsEndSound` | `[]sound_wave` | Sound when lowering the sights. |
| `ReloadStartSound` | `[]sound_wave` | Sound at the start of a reload. |
| `ReloadInsertSound` | `[]sound_wave` | Sound of inserting ammo. |
| `ReloadEndSound` | `[]sound_wave` | Sound at the end of a reload. |
| `OutOfAmmoSound` | `[]sound_wave` | Sound when out of ammo. |
| `AllowAimDownSightsInAir` | `logic` | Whether you can aim down sights in the air. `false` on `assault_rifle_template`. |
| `AllowAimDownSightsDuringReload` | `logic` | Whether you can aim down sights while reloading. `true` on `assault_rifle_template`. |

## Functions
| Function | Description |
| --- | --- |
| `Set…` | Each name in the table above has a function with `Set` in front, such as `SetDamage` and `SetFireRate`. |
| `BeginFire` | Starts firing. |
| `EndFire` | Stops firing. |
| `IsFiring` | Succeeds while firing. |
| `OnRemovingFromScene` | Called by the engine. |

## Related
- [Weapons](../Weapons/README.md)
- [fort_multi_trace_weapon_component](../fort_multi_trace_weapon_component/README.md)
