# Items

> 要約: 回復・弾・食べ物・カギなど、武器以外のアイテムのclass 319個の一覧と、プレイヤーに渡す方法。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Items`

## 使いどころ
回復アイテムや資材を、コードの条件に合わせて渡したいときに使います。武器は[Weapons](../Weapons/README.md)に分かれています。

決まった物を渡すだけなら[item_granter_device](../item_granter_device/README.md)、地面に置いて拾わせるなら[item_spawner_device](../item_spawner_device/README.md)の方が手軽です。

## 使い方
プレイヤーの持ち物は、種類ごとのインベントリに分かれています。渡したい物に合うインベントリを探して、`AddItem`で入れます。

```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Itemization }
using { /Fortnite.com/Items }
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# ボタンを押した人の弾薬インベントリに、シェルを入れる
shell_box_device<public> := class(creative_device):

    @editable
    GiveButton:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Subscription := GiveButton.InteractedWithEvent.Subscribe(OnPressed)
        defer:
            Subscription.Cancel()
        Sleep(Inf)

    OnPressed(Agent:agent):void =
        if (Player := player[Agent]):
            Give(Player)

    Give(Player:player):void =
        for (Ammo : Player.FindDescendantComponents(fort_inventory_ammo_component)):
            Added := Ammo.AddItem(AmmoShells_BR_PreSeason_Common{})
            if (not Added.GetSuccess[]):
                Print("弾が入りませんでした")
```
（型チェック済み・v44.10）

| 入れる物 | 探すインベントリ |
| --- | --- |
| 武器やガジェット | [fort_inventory_weapon_hotbar_component](../fort_inventory_weapon_hotbar_component/README.md) |
| 弾 | [fort_inventory_ammo_component](../fort_inventory_ammo_component/README.md) |
| 資材 | [fort_inventory_resources_component](../fort_inventory_resources_component/README.md) |
| トラップ | [fort_inventory_trap_component](../fort_inventory_trap_component/README.md) |

`AddItem`は、呼んだインベントリにだけ入れます。自分で作った入れ子のインベントリから入る所を探してほしい場合は、[AddItemDistribute](../../UnrealEngine/inventory_component/README.md)を使います。

ラウンドの始めに配る場合は、始まってから渡してください。早く渡すと、持ち物のリセットで消えます。

## 動きと注意点
「ホットバーに出ない」という場合は、アイテムのカテゴリを見てください。武器のカテゴリに入っていない物は、ほかに空きが無いときだけホットバーに入ります。

武器と同じで、地面に置く物の形ではありません。

## 名前の読み方
class名は「系統_版_レアリティ」の形です。たとえば`AmmoShells_BR_PreSeason_Common`のように書きます。

版の部分は、`CH7S4`のような章とシーズンを表す名前です。同じ系統でも、版が違えば別のclassです。`*`の付いた物は非推奨です。

分け方は、名前に入っている言葉だけを手がかりにしています。

## 一覧
### 弾
| 系統 | 版とレアリティ |
| --- | --- |
| `AmmoArrows` | `BR_CH2S6`: Common |
| `AmmoHeavyBullets` | `BR_PreSeason`: Common |
| `AmmoLightBullets` | `BR_PreSeason`: Common |
| `AmmoMediumBullets` | `BR_PreSeason`: Common |
| `AmmoRockets` | `BR_PreSeason`: Common |
| `AmmoShells` | `BR_PreSeason`: Common |

### カギとカード
| 系統 | 版とレアリティ |
| --- | --- |
| `AuthorityKeycard` | `BR_CH2S3`: Legendary |
| `CattyCornerKeycard` | `BR_CH2S3`: Legendary |
| `CommandCavernKeycard` | `BR_CH3S2`: Legendary |
| `EstateVaultKeycard` | `BR_CH4S4`: Legendary |
| `FortillaKeycard` | `BR_CH2S3`: Legendary |
| `GrottoKeycard` | `BR_CH2S2`: Legendary |
| `Key` | `BR_CH3S4`: Rare |
| `RigKeycard` | `BR_CH2S2`: Legendary |
| `SharkKeycard` | `BR_CH2S2`: Legendary |

### 回復とシールド
| 系統 | 版とレアリティ |
| --- | --- |
| `Bandage` | `BR_PreSeason`: Common / `BR_CH5S1`: Common |
| `BandageBazooka` | `BR_CH2S1`: Epic |
| `ChiliChugSplash` | `BR_CH2S8`: Exotic |
| `ChugCannon` | `BR_CH2S5`: Exotic |
| `ChugJug` | `BR_CH1S2`: Legendary / `BR_CH6S2`: Legendary |
| `ChugSplash` | `BR_CH1S9`: Rare |
| `HealEgg` | `BR_CH4S2`: Uncommon |
| `MedKit` | `BR_PreSeason`: Uncommon / `BR_CH5S1`: Uncommon |
| `MedMist` | `BR_CH3S1`: Uncommon |
| `OceansBottomlessChugJug` | `BR_CH2S3`: Mythic |
| `ShieldFish` | `BR_CH2S4`: Rare |
| `ShieldKeg` | `BR_CH3S1`: Rare |
| `ShieldMushroom` | `BR_CH1S4`: Common |
| `ShieldPotion` | `BR_PreSeason`: Rare / `BR_CH5S1`: Rare |
| `Slurpfish` | `BR_CH2S1`: Epic |
| `SlurpJuice` | `BR_CH1S1`: Legendary / `BR_CH6S4`: Epic |
| `SlurpMushroom` | `BR_CH2S1`: Common |
| `SmallShieldPotion` | `BR_CH1S2`: Uncommon / `BR_CH5S1`: Uncommon |

### 恐竜の卵
| 系統 | 版とレアリティ |
| --- | --- |
| `BlueFleckedDinoEgg` | `Creative_V1`: Rare |
| `BlueShimmeringDinoEgg` | `Creative_V1`: Rare |
| `BlueSpeckledDinoEgg` | `Creative_V1`: Rare |
| `BrownDinoEgg` | `Creative_V1`: Rare |
| `BrownSpeckledDinoEgg` | `Creative_V1`: Rare |
| `GrayEruptionDinoEgg` | `Creative_V1`: Rare |
| `GreenDinoEgg` | `Creative_V1`: Rare |
| `GreenFleckedDinoEgg` | `Creative_V1`: Rare |
| `GreenMarbledDinoEgg` | `Creative_V1`: Rare |
| `PinkMarbledDinoEgg` | `Creative_V1`: Rare |
| `RedEruptionDinoEgg` | `Creative_V1`: Rare |
| `RedFleckedDinoEgg` | `Creative_V1`: Rare |
| `RedShimmeringDinoEgg` | `Creative_V1`: Rare |
| `WhiteDinoEgg` | `Creative_V1`: Rare |
| `WhiteMarbledDinoEgg` | `Creative_V1`: Rare |
| `WhiteShimmeringDinoEgg` | `Creative_V1`: Rare |
| `WhiteSpeckledDinoEgg` | `Creative_V1`: Rare |
| `YellowEruptionDinoEgg` | `Creative_V1`: Rare |

### 資材と素材
| 系統 | 版とレアリティ |
| --- | --- |
| `ActivePowercell` | `Creative_V1`: Epic |
| `AdhesiveResin` | `Creative_V1`: Uncommon |
| `AnimalBones` | `BR_CH2S6`: Common |
| `Batteries` | `Creative_V1`: Common |
| `BrightcoreOre` | `Creative_V1`: Epic |
| `CarvedTwine` | `Creative_V1`: Uncommon |
| `CharBlackMineralPowder` | `Creative_V1`: Common |
| `Coal` | `Creative_V1`: Uncommon |
| `CopperOre` | `Creative_V1`: Epic |
| `DuctTape` | `Creative_V1`: Uncommon |
| `EfficientMechanicalParts` | `Creative_V1`: Rare |
| `FineGrainMineralPowder` | `Creative_V1`: Common |
| `LumpOfCoal` | `BR_CH2S1`: Common |
| `MalachiteOre` | `Creative_V1`: Epic |
| `MechanicalParts` | `BR_CH2S6`: Common |
| `Metal` | `BR_PreSeason`: Common |
| `MonsterParts` | `BR_CH2S8`: Common |
| `ObsidianOre` | `Creative_V1`: Epic |
| `OxidizedMineralPowder` | `Creative_V1`: Common |
| `PeakyTwine` | `Creative_V1`: Uncommon |
| `Planks` | `Creative_V1`: Common |
| `QuartzCrystal` | `Creative_V1`: Uncommon |
| `RainbowCrystal` | `Creative_V1`: Epic |
| `RoughMineralPowder` | `Creative_V1`: Common |
| `RoughOre` | `Creative_V1`: Common |
| `RustyMechanicalParts` | `Creative_V1`: Rare |
| `ShadowshardCrystal` | `Creative_V1`: Epic |
| `SilverOre` | `Creative_V1`: Epic |
| `SimpleMechanicalParts` | `Creative_V1`: Rare |
| `SimpleMineralPowder` | `Creative_V1`: Common |
| `SimpleTwine` | `Creative_V1`: Uncommon |
| `SleekMechanicalParts` | `Creative_V1`: Rare |
| `SpectralTwine` | `Creative_V1`: Uncommon |
| `SpectroliteOre` | `Creative_V1`: Epic |
| `Stone` | `BR_PreSeason`: Common |
| `StringyTwine` | `Creative_V1`: Uncommon |
| `SturdyMechanicalParts` | `Creative_V1`: Rare |
| `SturdyTwine` | `Creative_V1`: Uncommon |
| `SunbeamCrystal` | `Creative_V1`: Epic |
| `VindertechMechanicalParts` | `Creative_V1`: Rare |
| `Wood` | `BR_PreSeason`: Common |

### 投げる物と爆発物
| 系統 | 版とレアリティ |
| --- | --- |
| `BigBushBomb` | `BR_CH4S1`: Rare |
| `BlizzardGrenade` | `BR_CH6S1`: Rare |
| `BoogieBomb` | `BR_CH1S2`: Rare |
| `ChillerGrenade` | `BR_CH1S7`: Common |
| `Clinger` | `BR_CH1S3`: Uncommon |
| `ClusterClinger` | `BR_CH5S1`: Uncommon |
| `Dynamite` | `BR_CH1S6`: Uncommon |
| `FireflyJar` | `BR_CH2S3`: Rare |
| `FireGrenade` | `Ballistic_V1`: Common |
| `FlowBerryMistGrenade` | `BR_CH7S1`: Epic |
| `FragGrenade` | `Ballistic_V1`: Common |
| `Grenade` | `BR_PreSeason`: Common / `BR_CH7S1`: Common / `OG_CH1S1`: Common / `BR_CH4MS1`: Common* |
| `ImpulseGrenade` | `BR_CH1S2`: Rare / `Ballistic_V1`: Common |
| `MedMistSmokeGrenade` | `BR_CH6S2`: Rare |
| `OrangePaintGrenade` | `BR_CH2S2`: Rare |
| `OverdriveGrenade` | `BR_CH7S2`: Rare |
| `ProximityMine` | `BR_CH2S2`: Rare / `Ballistic_V1`: Common |
| `PurplePaintGrenade` | `BR_CH2S2`: Rare |
| `ReconGrenade` | `Ballistic_V1`: Common |
| `RemoteExplosives` | `BR_CH1S3`: Epic |
| `ShadowBomb` | `BR_CH1S8`: Uncommon |
| `ShockwaveGrenade` | `BR_CH1S5`: Epic |
| `SmokeCloud` | `BR_CH7S3`: Common |
| `SmokeGrenade` | `BR_CH1S1`: Uncommon / `Ballistic_V1`: Common |
| `StinkBomb` | `BR_CH1S4`: Rare |
| `StinkSac` | `BR_CH2S6`: Uncommon |
| `UnstableBounceGrenade` | `BR_CH6S3`: Exotic |

### 移動に使う物
| 系統 | 版とレアリティ |
| --- | --- |
| `Balloons` | `BR_CH1S6`: Rare |
| `CrashPad` | `BR_CH2S2`: Rare |
| `CrashPadJr` | `BR_CH4S4`: Uncommon |
| `Gliders` | `BR_CH1S7`: Rare |
| `GrappleGlider` | `BR_CH3S4`: Epic |
| `GrappleGlove` | `BR_CH3S3`: Epic |
| `Grappler` | `BR_CH1S5`: Epic |
| `IcyGrappler` | `BR_CH2S8`: Exotic |
| `Jetpack` | `BR_CH1S4`: Legendary |
| `JulesGliderGun` | `BR_CH2S3`: Mythic |
| `JunkRift` | `BR_CH1SX`: Epic |
| `LaunchPad` | `BR_CH3S4`: Rare |
| `LawlessRiftLauncher` | `BR_CH6S2`: Exotic |
| `RiftPointDevice` | `Ballistic_V1`: Exotic |
| `RiftToGo` | `BR_CH1S5`: Epic |
| `SkyesGrappler` | `BR_CH2S2`: Mythic |
| `SpeedBoostHigh` | `Creative_V1`: Epic |
| `SpeedBoostLow` | `Creative_V1`: Uncommon |
| `SpeedBoostMedium` | `Creative_V1`: Rare |
| `SpireJumpboots` | `BR_CH2S6`: Mythic |
| `SuperLaunchPad` | `Creative_V1`: Epic |
| `WingsOfIcarus` | `BR_CH5S2`: Epic |
| `Wingsuit` | `BR_CH7S1`: Epic |

### 食べ物と魚
| 系統 | 版とレアリティ |
| --- | --- |
| `Apple` | `BR_CH1S4`: Common |
| `Bacon` | `Creative_V1`: Common |
| `Banana` | `BR_CH1S8`: Common |
| `BananaOfTheGods` | `BR_CH5S2`: Legendary |
| `BlueMushroom` | `Creative_V1`: Uncommon |
| `Cabbage` | `BR_CH2S3`: Common |
| `CandyCorn` | `BR_CH2S4`: Common |
| `Coconut` | `BR_CH1S8`: Common |
| `Corn` | `BR_CH2S3`: Common |
| `CuddleFish` | `BR_CH2S6`: Rare |
| `ExoticSlapBerryFizz` | `BR_CH6S4`: Exotic |
| `Flopper` | `BR_CH2S1`: Uncommon |
| `FlowBerry` | `BR_CH5S1`: Uncommon |
| `FlowBerryFizz` | `BR_CH5S1`: Rare |
| `FrozenIcecreamCone` | `BR_CH3S3`: Common |
| `GuzzleJuice` | `BR_CH3S1`: Uncommon |
| `GuzzlingIcecreamCone` | `BR_CH3S3`: Uncommon |
| `Honey` | `Creative_V1`: Rare |
| `HopEgg` | `BR_CH4S2`: Rare |
| `HopFlopper` | `BR_CH2S4`: Epic |
| `IcecreamCone` | `BR_CH3S3`: Common |
| `Jellyfish` | `BR_CH2S4`: Rare |
| `Meat` | `BR_CH2S6`: Uncommon |
| `MidasFlopper` | `BR_CH2S4`: Legendary |
| `Milk` | `Creative_V1`: Uncommon |
| `MythicGoldfish` | `BR_CH2S1`: Mythic |
| `Pepper` | `BR_CH1S8`: Common |
| `PepperMint` | `BR_CH2S4`: Common |
| `PinkMushroom` | `Creative_V1`: Uncommon |
| `PizzaParty` | `BR_CH3S1`: Epic |
| `PizzaSlice` | `BR_CH3S1`: Rare |
| `Pumpkin` | `Creative_V1`: Common |
| `RedMushroom` | `Creative_V1`: Uncommon |
| `RiftFish` | `BR_CH2S5`: Epic |
| `RoastedChicken` | `Creative_V1`: Uncommon |
| `ShadowFlopper` | `BR_CH2S8`: Rare |
| `SlapBerry` | `BR_CH4S1`: Uncommon |
| `SlapCandyCorn` | `BR_CH7S4`: Exotic |
| `SlapJuice` | `BR_CH4S1`: Rare |
| `SlapperoniPizza` | `BR_CH7S2`: Legendary |
| `SnowyFlopper` | `BR_CH2S5`: Uncommon |
| `SpicyFish` | `BR_CH2S4`: Rare |
| `SpicyIcecreamCone` | `BR_CH3S3`: Common |
| `StinkFish` | `BR_CH2S6`: Uncommon |
| `ThermalFish` | `BR_CH2S4`: Legendary |
| `VendettaFlopper` | `BR_CH2S4`: Legendary |
| `WhiteMushroom` | `Creative_V1`: Uncommon |
| `YellowMushroom` | `Creative_V1`: Uncommon |
| `ZeroPointFish` | `BR_CH2S5`: Rare |

### そのほか
| 系統 | 版とレアリティ |
| --- | --- |
| `Acorn` | `Creative_V1`: Common |
| `AirStrike` | `BR_CH1S9`: Legendary |
| `AlienNanites` | `BR_CH2S7`: Common |
| `ArmoredWall` | `BR_CH2S8`: Uncommon |
| `BirthdayPresents` | `BR_CH1S9`: Legendary |
| `BlastPowder` | `Creative_V1`: Uncommon |
| `BoarHair` | `Creative_V1`: Uncommon |
| `BoomBox` | `BR_CH1S7`: Epic |
| `BottleRockets` | `BR_CH1S7`: Uncommon |
| `Bouncer` | `BR_CH1S4`: Rare |
| `BrickABunker` | `BR_CH7S2`: Common |
| `BubbleShield` | `Ballistic_V1`: Common |
| `Bush` | `BR_CH1S1`: Legendary |
| `BusinessTurret` | `BR_CH4S4`: Epic |
| `Butter` | `Creative_V1`: Uncommon |
| `CeilingZapper` | `OG_CH1S1`: Rare / `BR_CH4MS1`: Rare* / `BR_CH1S1`: Rare* |
| `Chiller` | `BR_CH1S6`: Common |
| `CloakGauntlets` | `BR_CH4S3`: Epic |
| `CozyCampfire` | `BR_CH1S2`: Rare |
| `CreativeFishingRod` | `Creative_V1`: Common |
| `CreativeProFishingRod` | `Creative_V1`: Rare |
| `CreepinCardboard` | `BR_CH2S2`: Uncommon |
| `DamageTrap` | `BR_CH1S2`: Uncommon |
| `Decoy` | `BR_CH2S2`: Rare |
| `DialADrop` | `BR_CH3S4`: Epic |
| `Diamond` | `Creative_V1`: Epic |
| `EnhancedHarpoonGun` | `BR_CH7S2`: Mythic |
| `FalconScout` | `BR_CH4S1`: Epic |
| `FibrousHerbs` | `Creative_V1`: Common |
| `FireTrap` | `BR_CH2S4`: Uncommon |
| `Flag` | `Creative_V1`: Rare |
| `Flashbang` | `Ballistic_V1`: Common |
| `Flashlight` | `Creative_V1`: Rare |
| `FlowerPetals` | `Creative_V1`: Common |
| `FriendZoneBubble` | `BR_CH7S3`: Exotic |
| `GasCan` | `BR_CH2S3`: Common |
| `Gold` | `BR_CH2S1`: Common |
| `GoldSplash` | `BR_CH6S2`: Rare |
| `Grub` | `Creative_V1`: Common |
| `GuardianShield` | `BR_CH4S1`: Rare |
| `HarpoonGun` | `BR_CH2S1`: Rare |
| `Herb` | `Creative_V1`: Common |
| `HolidayPresents` | `BR_CH2S5`: Legendary |
| `HopDrop` | `BR_CH2S4`: Common |
| `InflateABull` | `BR_CH2S7`: Rare |
| `JellyBean` | `BR_CH2S4`: Common |
| `Jewel` | `Creative_V1`: Rare |
| `LawlessSlapCannon` | `BR_CH6S2`: Exotic |
| `LawlessSlapJug` | `BR_CH6S2`: Exotic |
| `LemonLime` | `Creative_V1`: Common |
| `LightridersSurfCube` | `BR_CH6S3`: Mythic |
| `LilWhipsSpecialServe` | `BR_CH3S3`: Legendary |
| `LimitlessSevenSliders` | `BR_CH7S3`: Mythic |
| `MapleSyrup` | `Creative_V1`: Uncommon |
| `MystForm` | `BR_CH6S3`: Epic |
| `NightRosesVoidOniMask` | `BR_CH6S1`: Mythic |
| `NitroSplash` | `BR_CH5S3`: Rare |
| `Overdrive` | `Ballistic_V1`: Common |
| `PatchworkTool` | `Creative_V1`: Rare |
| `PoisonDartTrap` | `BR_CH1S8`: Uncommon |
| `PortABunker` | `BR_CH3S4`: Uncommon |
| `PortACover` | `BR_CH6S2`: Rare |
| `PortAFort` | `BR_CH1S3`: Rare |
| `PortAFortress` | `BR_CH1S5`: Legendary |
| `PrecisionAirStrike` | `BR_CH6S4`: Legendary |
| `Presents` | `BR_CH1S7`: Legendary |
| `PropOMatic` | `Creative_V1`: Rare |
| `PulseScanner` | `BR_CH6S2`: Epic |
| `RaptorEye` | `Creative_V1`: Rare |
| `RepairTorch` | `BR_CH3S2`: Rare |
| `RotatingGizmo` | `Creative_V1`: Rare |
| `RustyCan` | `BR_CH2S1`: Common |
| `SevenSliders` | `BR_CH7S3`: Epic |
| `SharkTooth` | `Creative_V1`: Rare |
| `ShieldBreakerEMP` | `BR_CH4S4`: Rare |
| `ShieldBubble` | `BR_CH1SX`: Rare |
| `ShieldBubbleJr` | `BR_CH5S2`: Uncommon |
| `ShockRock` | `BR_CH7S3`: Epic |
| `Shove` | `Creative_V1`: Common |
| `SignalRemote` | `Creative_V1`: Common |
| `SignalRemoteA` | `Creative_V1`: Uncommon |
| `SignalRemoteB` | `Creative_V1`: Rare |
| `SignalRemoteC` | `Creative_V1`: Epic |
| `SignalRemoteD` | `Creative_V1`: Legendary |
| `SkylineDeployer` | `BR_CH7S2`: Rare |
| `SlapperoniSlice` | `BR_CH7S2`: Legendary |
| `SlapSplash` | `BR_CH4S3`: Rare |
| `SmallFry` | `BR_CH2S1`: Common |
| `SneakySnowman` | `BR_CH2S1`: Rare / `OG_CH1S7`: Common |
| `StealthSplash` | `BR_CH7S1`: Rare |
| `StormFlip` | `BR_CH1S9`: Epic |
| `SuperSlapSplash` | `BR_CH4S3`: Exotic |
| `SurfCube` | `BR_CH6S3`: Epic |
| `Telekineticon` | `Creative_V1`: Common |
| `ThermalTaffy` | `BR_CH2S4`: Common |
| `Thermite` | `BR_CH6S2`: Rare |
| `ThunderboltOfZeus` | `BR_CH5S2`: Mythic |
| `Torch` | `Creative_V1`: Rare |
| `TrackingVisor` | `BR_CH6S3`: Rare |
| `Unarmed` | `Creative_V1`: Common |
| `VehicleModCowCatcher` | `BR_CH3S2`: Common |
| `VehicleModOffRoadTires` | `BR_CH2S6`: Common |
| `VoidOniMask` | `BR_CH6S1`: Epic |
| `WallDynamo` | `OG_CH1S1`: Rare / `BR_CH4MS1`: Rare* / `BR_CH1S1`: Rare* |
| `Wheat` | `Creative_V1`: Common |
| `WildguardReliksCloakGauntlets` | `BR_CH4S3`: Mythic |
| `WildwaspJar` | `BR_CH4S3`: Rare |
| `WitchBroom` | `BR_CH2S4`: Mythic / `BR_CH6S4`: Epic |
| `WolfTooth` | `Creative_V1`: Uncommon |
| `ZeroPointPretzel` | `BR_CH2S8`: Uncommon |

## 非推奨のアイテム
古いコードにこの名前が残っていたら、右の名前に替えてください。

| 非推奨のclass | 代わり |
| --- | --- |
| `CeilingZapper_BR_CH4MS1_Rare` | `CeilingZapper_OG_CH1S1_Rare` |
| `CeilingZapper_BR_CH1S1_Rare` | `CeilingZapper_OG_CH1S1_Rare` |
| `Grenade_BR_CH4MS1_Common` | `Grenade_OG_CH1S1_Common` |
| `WallDynamo_BR_CH4MS1_Rare` | `WallDynamo_OG_CH1S1_Rare` |
| `WallDynamo_BR_CH1S1_Rare` | `WallDynamo_OG_CH1S1_Rare` |

## 物をつかんで動かすアイテム
`Telekineticon_Creative_V1_Common`は、離れた物をつかんで動かすアイテムです。experimentalなので、使った島は公開できません。動きは[telekineticon_component](../telekineticon_component/README.md)で調整します。

## 関連
- [Weapons](../Weapons/README.md)
- [inventory_component](../../UnrealEngine/inventory_component/README.md)
- [断られたときのエラー](../../UnrealEngine/Itemization/ItemErrors.md)
