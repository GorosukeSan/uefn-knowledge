# fort_trace_weapon_component

> 要約: （武器 entity）ヒットスキャン武器の component。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Armory`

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
| `Damage` `@editable` | `var<private> Damage<native><public>:float = external {}` | 武器が与えるダメージ。 |
| `EnvironmentalDamageMultiplier` `@editable` | `var<private> EnvironmentalDamageMultiplier<native><public>:float = external {}` | 環境物に対するダメージ倍率。 |
| `RangeDamageMultiplier` `@editable` | `var<private> RangeDamageMultiplier<native><public>:[]fort_range_damage_multiplier = external {}` | 距離に応じたダメージ倍率。 |
| `MaxRange` `@editable` | `var<private> MaxRange<native><public>:float = external {}` | 武器の最大射程。 |
| `FireRate` `@editable` | `var<private> FireRate<native><public>:float = external {}` | 武器の連射速度。 |
| `ReloadTime` `@editable` | `var<private> ReloadTime<native><public>:float = external {}` | 武器のリロード時間。 |
| `ExpansionRateMultiplierPerShot` `@editable` | `var<private> ExpansionRateMultiplierPerShot<native><public>:float = external {}` | 1発ごとの武器の拡散の広がりに影響する倍率。 |
| `CooldownRateMultiplierOverTime` `@editable` | `var<private> CooldownRateMultiplierOverTime<native><public>:float = external {}` | 撃っていない間に、時間とともに武器の拡散が収まる速さに影響する倍率。 |
| `IdleSpreadMultiplier` `@editable` | `var<private> IdleSpreadMultiplier<native><public>:float = external {}` | 待機中の武器の拡散に影響する倍率。 |
| `MovingSpreadMultiplier` `@editable` | `var<private> MovingSpreadMultiplier<native><public>:float = external {}` | 移動中の武器の拡散に影響する倍率。 |
| `CrouchingSpreadMultiplier` `@editable` | `var<private> CrouchingSpreadMultiplier<native><public>:float = external {}` | しゃがみ中の武器の拡散に影響する倍率。 |
| `SlidingSpreadMultiplier` `@editable` | `var<private> SlidingSpreadMultiplier<native><public>:float = external {}` | スライディング中の武器の拡散に影響する倍率。 |
| `SprintingSpreadMultiplier` `@editable` | `var<private> SprintingSpreadMultiplier<native><public>:float = external {}` | スプリント中の武器の拡散に影響する倍率。 |
| `AimDownSightSpreadMultiplier` `@editable` | `var<private> AimDownSightSpreadMultiplier<native><public>:float = external {}` | 照準を覗いている（ADS）間の武器の拡散に影響する倍率。 |
| `RecoilMultiplier` `@editable` | `var<private> RecoilMultiplier<native><public>:float = external {}` | 武器の反動に影響する倍率。 |
| `AimDownSightRecoilMultiplier` `@editable` | `var<private> AimDownSightRecoilMultiplier<native><public>:float = external {}` | 照準を覗いている（ADS）ときの武器の反動に影響する倍率。 |
| `MagazineCapacity` `@editable` | `var<private> MagazineCapacity<native><public>:int = external {}` | 武器のマガジンの容量。 |
| `ShotAmmoCost` `@editable` | `var<private> ShotAmmoCost<native><public>:int = external {}` | 1発ごとに消費する弾薬の量。 |
| `MuzzleOffset` `@editable` | `var<private> MuzzleOffset<native><public>:(/Verse.org/SpatialMath:)transform = external {}` | 武器の銃口をずらすtransform。 |
| `MuzzleFlash` `@editable` | `var<private> MuzzleFlash<native><public>:?particle_system = external {}` | 武器のマズルフラッシュに使うパーティクルシステム。 |
| `BulletTracer` `@editable` | `var<private> BulletTracer<native><public>:?particle_system = external {}` | 武器の弾道（トレーサー）に使うパーティクルシステム。FXシステムのHitDistanceパラメーターは、着弾までの距離か武器の最大射程に合わせて更新される。 |
| `EjectionPortOffset` `@editable` | `var<private> EjectionPortOffset<native><public>:(/Verse.org/SpatialMath:)transform = external {}` | 薬莢の排出エフェクトをずらすtransform。 |
| `BulletShells` `@editable` | `var<private> BulletShells<native><public>:?particle_system = external {}` | 武器の薬莢に使うパーティクルシステム。 |
| `WeaponFireSound` `@editable` | `var<private> WeaponFireSound<native><public>:[]sound_wave = external {}` | 武器を撃つときに使うサウンド。 |
| `EquipSound` `@editable` | `var<private> EquipSound<native><public>:[]sound_wave = external {}` | 武器を装備するときに使うサウンド。 |
| `AimingDownSightsStartSound` `@editable` | `var<private> AimingDownSightsStartSound<native><public>:[]sound_wave = external {}` | 照準を覗き始めるときに使うサウンド。 |
| `AimingDownSightsEndSound` `@editable` | `var<private> AimingDownSightsEndSound<native><public>:[]sound_wave = external {}` | 照準を覗くのをやめるときに使うサウンド。 |
| `ReloadStartSound` `@editable` | `var<private> ReloadStartSound<native><public>:[]sound_wave = external {}` | リロードを始めるときに使うサウンド。 |
| `ReloadInsertSound` `@editable` | `var<private> ReloadInsertSound<native><public>:[]sound_wave = external {}` | リロード中にマガジンを差し込むときに使うサウンド。 |
| `ReloadEndSound` `@editable` | `var<private> ReloadEndSound<native><public>:[]sound_wave = external {}` | リロードを終えるときに使うサウンド。 |
| `OutOfAmmoSound` `@editable` | `var<private> OutOfAmmoSound<native><public>:[]sound_wave = external {}` | 武器の弾薬が切れたときに使うサウンド。 |
| `AllowAimDownSightsInAir` `@editable` | `var<private> AllowAimDownSightsInAir<native><public>:logic = external {}` | 空中で照準を覗く（ADS）ことを有効・無効にする。 |
| `AllowAimDownSightsDuringReload` `@editable` | `var<private> AllowAimDownSightsDuringReload<native><public>:logic = external {}` | 武器のリロード中に照準を覗く（ADS）ことを有効・無効にする。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [OnRemovingFromScene](OnRemovingFromScene.md) |  |
| [BeginFire](BeginFire.md) | 武器の発射を開始する。使用者が発射入力を押し続けた状態と同じ。 |
| [EndFire](EndFire.md) | 武器の発射を終了する。使用者が発射入力を離した状態と同じ。 |
| [IsFiring](IsFiring.md) | 撃っている最中なら成功。 |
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
- v43.12: `AssaultRifle_BR_PreSeason_Common{} を作ってシーンに入れ、付いている component の種類` → `kinds=other,other,item,other,other,other,transform`
- v44.00: `assault_rifle_template{}` の `GetComponent[fort_trace_weapon_component]` は成功する。既定値は Damage 35.0・FireRate 3.9・MaxRange 27500.0・ReloadTime 2.53・MagazineCapacity 25・ShotAmmoCost 1・倍率はすべて 1.0・RangeDamageMultiplier 5 段・WeaponFireSound 3 個・ほかの音は 1 個・AllowAimDownSightsDuringReload true・AllowAimDownSightsInAir false。float の setter は負の値を 0.0 に、MagazineCapacity は 1 未満を 1 に、ShotAmmoCost は 0 未満を 0 にする
