# fort_trace_weapon_component

> 要約: 銃の性能が全部入っているcomponentです。威力、連射、弾数、拡散、音まで、ゲーム中に変えられます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Armory`

## 使いどころ
配る前に自分用の強さにする、強化台で威力を上げる、レアリティで差を付ける、といった調整に使います。`pistol_template`や`assault_rifle_template`には最初から付いています。

値は`Damage`のように読み、`SetDamage(50.0)`のように「`Set`＋名前」の関数で変えます。直接`set`はできません。

## 使い方
ピストルを強くしてから渡すdeviceです。

（型チェック済み・v44.10）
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
                Print("空きが無かった")

    MakePistol():entity =
        Pistol := pistol_template{}
        if (Weapon := Pistol.GetComponent[fort_trace_weapon_component]):
            Weapon.SetDamage(Damage)
            Weapon.SetMagazineCapacity(MagazineCapacity)
            Weapon.SetReloadTime(1.0)
            # 近くは2倍、遠くは半分
            Weapon.SetRangeDamageMultiplier(array:
                fort_range_damage_multiplier{Range := 0.0, DamageMultiplier := 2.0}
                fort_range_damage_multiplier{Range := 5000.0, DamageMultiplier := 0.5}
            )
        Pistol
```

設定は、シーンに入れる前でも後でも同じように効きました（v44.00）。渡した後の武器を強化するなら、持ち主から`FindDescendantComponents(fort_trace_weapon_component)`で探します。

## 動きと注意点
Fortniteの武器すべてに付いているわけではありません。個別のアサルトライフルのクラスには無かったので（v43.12）、`GetComponent`の失敗に備えてください。

`Set…`の関数はロールバックできず、`if`の条件や`<transacts>`の関数の中では呼べません。範囲の外を渡すと、`float`の負の値は0に、`MagazineCapacity`は1に、`ShotAmmoCost`は0に収まりました（v44.00）。

`BeginFire`は、持ち主が発射ボタンを押し続けたのと同じ動きです。持ち主のいない武器で呼んでも撃たず、`IsFiring[]`は失敗したままでした（v44.00）。置いただけの武器を砲台のように撃たせることはできませんでした。

`IsFiring[]`は実際に撃っているかを調べるので、`BeginFire`の後でもリロード中などは失敗することがあります。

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
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Damage` | `float` | 1発の威力。0〜1000。`assault_rifle_template`は35（この表のデフォルト値はv44.00の実測）。 |
| `EnvironmentalDamageMultiplier` | `float` | 建物などへの威力の倍率。 |
| `RangeDamageMultiplier` | `[]fort_range_damage_multiplier` | 距離ごとの威力の倍率。`assault_rifle_template`には5段階入っています（[fort_range_damage_multiplier](../fort_range_damage_multiplier/README.md)）。 |
| `MaxRange` | `float` | 弾が届く距離（cm）。`assault_rifle_template`は27500。 |
| `FireRate` | `float` | 連射の速さ。0〜25で、大きいほど速くなります。`assault_rifle_template`は3.9。 |
| `ReloadTime` | `float` | リロードの秒数。0〜10。`assault_rifle_template`は2.53。 |
| `MagazineCapacity` | `int` | マガジンに入る数。1〜1000。`assault_rifle_template`は25。 |
| `ShotAmmoCost` | `int` | 1発で使う弾の数。0〜10で、`assault_rifle_template`は1。0なら減りません。 |
| `ExpansionRateMultiplierPerShot` | `float` | 撃つたびに拡散が広がる速さの倍率。 |
| `CooldownRateMultiplierOverTime` | `float` | 広がった拡散が戻る速さの倍率。 |
| `IdleSpreadMultiplier` | `float` | 立ち止まっているときの拡散の倍率。0〜10。 |
| `MovingSpreadMultiplier` | `float` | 移動中の拡散の倍率。 |
| `CrouchingSpreadMultiplier` | `float` | しゃがみ中の拡散の倍率。 |
| `SlidingSpreadMultiplier` | `float` | スライディング中の拡散の倍率。 |
| `SprintingSpreadMultiplier` | `float` | 全力で走っているときの拡散の倍率。 |
| `AimDownSightSpreadMultiplier` | `float` | 照準をのぞいているときの拡散の倍率。 |
| `RecoilMultiplier` | `float` | 反動の倍率。ここまでの拡散と反動の倍率は、どれも0〜10で、`assault_rifle_template`は1.0。 |
| `AimDownSightRecoilMultiplier` | `float` | 照準をのぞいているときの反動の倍率。 |
| `MuzzleOffset` | `(/Verse.org/SpatialMath:)transform` | 銃口の位置。 |
| `MuzzleFlash` | `?particle_system` | 銃口の光。`false`で無しにできます。 |
| `BulletTracer` | `?particle_system` | 弾の軌跡。素材の`HitDistance`パラメーターには、着弾までの距離か、武器の最大射程が入ります。 |
| `EjectionPortOffset` | `(/Verse.org/SpatialMath:)transform` | 薬きょうが出る位置。 |
| `BulletShells` | `?particle_system` | 薬きょうのパーティクル。 |
| `WeaponFireSound` | `[]sound_wave` | 発射音。 |
| `EquipSound` | `[]sound_wave` | 構えたときの音。 |
| `AimingDownSightsStartSound` | `[]sound_wave` | 照準をのぞくときの音。 |
| `AimingDownSightsEndSound` | `[]sound_wave` | 照準を戻すときの音。 |
| `ReloadStartSound` | `[]sound_wave` | リロードの始まりの音。 |
| `ReloadInsertSound` | `[]sound_wave` | 弾を込める音。 |
| `ReloadEndSound` | `[]sound_wave` | リロードの終わりの音。 |
| `OutOfAmmoSound` | `[]sound_wave` | 弾切れの音。 |
| `AllowAimDownSightsInAir` | `logic` | 空中で照準をのぞけるか。`assault_rifle_template`は`false`。 |
| `AllowAimDownSightsDuringReload` | `logic` | リロード中に照準をのぞけるか。`assault_rifle_template`は`true`。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Set…` | `SetDamage`・`SetFireRate`のように、上の表の名前に`Set`を付けた関数がそれぞれあります。 |
| `BeginFire` | 撃ち始めます。 |
| `EndFire` | 撃つのをやめます。 |
| `IsFiring` | 今撃っていれば成功します。 |
| `OnRemovingFromScene` | エンジンが呼びます。 |

## 関連
- [Weapons](../Weapons/README.md)
- [fort_multi_trace_weapon_component](../fort_multi_trace_weapon_component/README.md)
- [learn: 武器の性能](https://learn.gorosuke.net/custom-item/weapon/weapon-stats/)
