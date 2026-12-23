# fort_trace_weapon_component

> 要約: （武器 entity）ヒットスキャン武器の component。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Armory`

## 宣言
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

## フィールド
| フィールド | 宣言 | digest の説明 |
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

## 関数
| 関数 | digest の説明 |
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

## 実機での挙動
- 片側だけ確認（v43.12 実機）: `AssaultRifle_BR_PreSeason_Common{} を作ってシーンに入れ、付いている component の種類` → `kinds=other,other,item,other,other,other,transform`
- 片側だけ確認（v44.00 実機）: `assault_rifle_template{}` の `GetComponent[fort_trace_weapon_component]` は成功する。既定値は Damage 35.0・FireRate 3.9・MaxRange 27500.0・ReloadTime 2.53・MagazineCapacity 25・ShotAmmoCost 1・倍率はすべて 1.0・RangeDamageMultiplier 5 段・WeaponFireSound 3 個・ほかの音は 1 個・AllowAimDownSightsDuringReload true・AllowAimDownSightsInAir false。float の setter は負の値を 0.0 に、MagazineCapacity は 1 未満を 1 に、ShotAmmoCost は 0 未満を 0 にする
