# fort_trace_weapon_component

> Summary: The component on weapons entities like pistols and assault rifles for tweaking weapon properties
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Armory`

## Declaration
```verse
# The component on weapons entities like pistols and assault rifles for tweaking weapon properties
fort_trace_weapon_component<native><public> := class<internal>(fort_weapon_component):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Damage` `@editable` | `var<private> Damage<native><public>:float = external {}` | The damage dealt by the weapon |
| `EnvironmentalDamageMultiplier` `@editable` | `var<private> EnvironmentalDamageMultiplier<native><public>:float = external {}` | The damage multiplier for the environment |
| `RangeDamageMultiplier` `@editable` | `var<private> RangeDamageMultiplier<native><public>:[]fort_range_damage_multiplier = external {}` | Range based damage multiplier |
| `MaxRange` `@editable` | `var<private> MaxRange<native><public>:float = external {}` | The max range of the weapon |
| `FireRate` `@editable` | `var<private> FireRate<native><public>:float = external {}` | The fire rate of the weapon |
| `ReloadTime` `@editable` | `var<private> ReloadTime<native><public>:float = external {}` | The reload time of the weapon |
| `ExpansionRateMultiplierPerShot` `@editable` | `var<private> ExpansionRateMultiplierPerShot<native><public>:float = external {}` | The multiplier that affects the weapon spread expansion per shot |
| `CooldownRateMultiplierOverTime` `@editable` | `var<private> CooldownRateMultiplierOverTime<native><public>:float = external {}` | The multiplier that affects the weapon spread cooldown over time when not shooting |
| `IdleSpreadMultiplier` `@editable` | `var<private> IdleSpreadMultiplier<native><public>:float = external {}` | The multiplier that affects the weapon spread while idle |
| `MovingSpreadMultiplier` `@editable` | `var<private> MovingSpreadMultiplier<native><public>:float = external {}` | The multiplier that affects the weapon spread while moving |
| `CrouchingSpreadMultiplier` `@editable` | `var<private> CrouchingSpreadMultiplier<native><public>:float = external {}` | The multiplier that affects the weapon spread while crouching |
| `SlidingSpreadMultiplier` `@editable` | `var<private> SlidingSpreadMultiplier<native><public>:float = external {}` | The multiplier that affects the weapon spread while sliding |
| `SprintingSpreadMultiplier` `@editable` | `var<private> SprintingSpreadMultiplier<native><public>:float = external {}` | The multiplier that affects the weapon spread while sprinting |
| `AimDownSightSpreadMultiplier` `@editable` | `var<private> AimDownSightSpreadMultiplier<native><public>:float = external {}` | The multiplier that affects the weapon spread while aiming down sights |
| `RecoilMultiplier` `@editable` | `var<private> RecoilMultiplier<native><public>:float = external {}` | The multiplier that affects the recoil of the weapon |
| `AimDownSightRecoilMultiplier` `@editable` | `var<private> AimDownSightRecoilMultiplier<native><public>:float = external {}` | The multiplier that affects the recoil of the weapon when aiming down sights |
| `MagazineCapacity` `@editable` | `var<private> MagazineCapacity<native><public>:int = external {}` | The magazine size of the weapon |
| `ShotAmmoCost` `@editable` | `var<private> ShotAmmoCost<native><public>:int = external {}` | The amount of ammo consumed per shot |
| `MuzzleOffset` `@editable` | `var<private> MuzzleOffset<native><public>:(/Verse.org/SpatialMath:)transform = external {}` | The transform by which to offset the weapon muzzle |
| `MuzzleFlash` `@editable` | `var<private> MuzzleFlash<native><public>:?particle_system = external {}` | The particle system to use for weapon muzzle flash |
| `BulletTracer` `@editable` | `var<private> BulletTracer<native><public>:?particle_system = external {}` | The particle system to use for weapon bullet tracers. The FX system's HitDistance parameter will update with impact distance or max range of the weapon. |
| `EjectionPortOffset` `@editable` | `var<private> EjectionPortOffset<native><public>:(/Verse.org/SpatialMath:)transform = external {}` | The transform by which to offset the bullet shell ejection FX |
| `BulletShells` `@editable` | `var<private> BulletShells<native><public>:?particle_system = external {}` | The particle system to use for weapon bullet shells |
| `WeaponFireSound` `@editable` | `var<private> WeaponFireSound<native><public>:[]sound_wave = external {}` | The sounds to use when firing the weapon |
| `EquipSound` `@editable` | `var<private> EquipSound<native><public>:[]sound_wave = external {}` | The sounds to use when equipping the weapon |
| `AimingDownSightsStartSound` `@editable` | `var<private> AimingDownSightsStartSound<native><public>:[]sound_wave = external {}` | The sounds to use when starting aiming down sights |
| `AimingDownSightsEndSound` `@editable` | `var<private> AimingDownSightsEndSound<native><public>:[]sound_wave = external {}` | The sounds to use when ending aiming down sights |
| `ReloadStartSound` `@editable` | `var<private> ReloadStartSound<native><public>:[]sound_wave = external {}` | The sounds to use when starting a reload |
| `ReloadInsertSound` `@editable` | `var<private> ReloadInsertSound<native><public>:[]sound_wave = external {}` | The sounds to use when inserting a magazine during reload |
| `ReloadEndSound` `@editable` | `var<private> ReloadEndSound<native><public>:[]sound_wave = external {}` | The sounds to use when finishing a reload |
| `OutOfAmmoSound` `@editable` | `var<private> OutOfAmmoSound<native><public>:[]sound_wave = external {}` | The sounds to use when the weapon is out of ammo |
| `AllowAimDownSightsInAir` `@editable` | `var<private> AllowAimDownSightsInAir<native><public>:logic = external {}` | Enable/Disable Aim Down Sights while in the air |
| `AllowAimDownSightsDuringReload` `@editable` | `var<private> AllowAimDownSightsDuringReload<native><public>:logic = external {}` | Enable/Disable Aim Down Sights while the weapon is reloading |

## Functions
| Function | Description (digest) |
| --- | --- |
| [OnRemovingFromScene](OnRemovingFromScene.md) |  |
| [BeginFire](BeginFire.md) | Begins firing the weapon, as if the wielder had pressed the fire input and kept holding it. |
| [EndFire](EndFire.md) | Ends firing the weapon, as if the wielder had released the fire input. |
| [IsFiring](IsFiring.md) | Fails if the weapon is not currently firing. Note that this could fail even if 'BeginFire' was called when the weapon is |
| [SetDamage](SetDamage.md) |  |
| [SetEnvironmentalDamageMultiplier](SetEnvironmentalDamageMultiplier.md) |  |
| [SetRangeDamageMultiplier](SetRangeDamageMultiplier.md) |  |
| [SetMaxRange](SetMaxRange.md) |  |
| [SetFireRate](SetFireRate.md) |  |
| [SetReloadTime](SetReloadTime.md) |  |
| [SetExpansionRateMultiplierPerShot](SetExpansionRateMultiplierPerShot.md) |  |
| [SetCooldownRateMultiplierOverTime](SetCooldownRateMultiplierOverTime.md) |  |
| [SetIdleSpreadMultiplier](SetIdleSpreadMultiplier.md) |  |
| [SetMovingSpreadMultiplier](SetMovingSpreadMultiplier.md) |  |
| [SetCrouchingSpreadMultiplier](SetCrouchingSpreadMultiplier.md) |  |
| [SetSlidingSpreadMultiplier](SetSlidingSpreadMultiplier.md) |  |
| [SetSprintingSpreadMultiplier](SetSprintingSpreadMultiplier.md) |  |
| [SetAimDownSightSpreadMultiplier](SetAimDownSightSpreadMultiplier.md) |  |
| [SetRecoilMultiplier](SetRecoilMultiplier.md) |  |
| [SetAimDownSightRecoilMultiplier](SetAimDownSightRecoilMultiplier.md) |  |
| [SetMagazineCapacity](SetMagazineCapacity.md) |  |
| [SetShotAmmoCost](SetShotAmmoCost.md) |  |
| [SetMuzzleOffset](SetMuzzleOffset.md) |  |
| [SetMuzzleFlash](SetMuzzleFlash.md) |  |
| [SetBulletTracer](SetBulletTracer.md) |  |
| [SetEjectionPortOffset](SetEjectionPortOffset.md) |  |
| [SetBulletShells](SetBulletShells.md) |  |
| [SetWeaponFireSound](SetWeaponFireSound.md) |  |
| [SetEquipSound](SetEquipSound.md) |  |
| [SetAimingDownSightsStartSound](SetAimingDownSightsStartSound.md) |  |
| [SetAimingDownSightsEndSound](SetAimingDownSightsEndSound.md) |  |
| [SetReloadStartSound](SetReloadStartSound.md) |  |
| [SetReloadInsertSound](SetReloadInsertSound.md) |  |
| [SetReloadEndSound](SetReloadEndSound.md) |  |
| [SetOutOfAmmoSound](SetOutOfAmmoSound.md) |  |
| [SetAllowAimDownSightsInAir](SetAllowAimDownSightsInAir.md) |  |
| [SetAllowAimDownSightsDuringReload](SetAllowAimDownSightsDuringReload.md) |  |

## Behavior in the editor
- Partially verified (v43.12, in the editor): `Create AssaultRifle_BR_PreSeason_Common{}, put it in the scene, and look at the kinds of components attached` → `kinds=other,other,item,other,other,other,transform`
