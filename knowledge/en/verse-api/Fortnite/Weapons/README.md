# Weapons

> Summary: List of the 1133 Fortnite weapon classes, and how to give them to players.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Weapons`

## When to use it
Use them to hand out standard weapons from Verse without placing a device. Each one is an `entity` class; create it with `{}` and put it in an inventory.

To give one fixed weapon, [item_granter_device](../item_granter_device/README.md) is easier, since you pick the item in the editor. Choose these classes when code decides which weapon to give, or when you do not want more devices in the level. To set the damage and so on yourself, start from a template such as `pistol_template`.

## How to use it
Find the weapon hotbar inside the player and add the weapon with `AddItem`.

```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Itemization }
using { /Fortnite.com/Weapons }
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Adds one shotgun to the weapon hotbar of whoever pressed the button
shotgun_stand_device<public> := class(creative_device):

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
        for (Hotbar : Player.FindDescendantComponents(fort_inventory_weapon_hotbar_component)):
            Added := Hotbar.AddItem(PumpShotgun_OG_CH1S1_Common{})
            if (not Added.GetSuccess[]):
                Print("Could not be added to the hotbar")
```
(type-checked, v44.10)

It may not fit, for example when the slots are full. Always check the result.

To give weapons to everyone at the start of a round, wait until the round has started. Items given too early disappear when the inventory is reset at the start. See [Items and inventory](../../../uefn/04_Gameplay_Platform/ItemsInventoryAndClassSetup.md) for the steps.

## Behavior and notes
They are not meant to be placed on the ground. The three that were examined had neither a mesh nor a transform component (v44.10).

The components inside differ by weapon. An assault rifle tried on v43.00 had no component for firing. If you want to react to shots, first check that `GetComponent[fort_trace_weapon_component]` succeeds.

`<final>` was removed in v43.00, so you can also make subclasses.

## How to read the names
A class name has the form family_version_rarity. If the `PumpShotgun` row below has `OG_CH1S1`: Common, write `PumpShotgun_OG_CH1S1_Common`.

The version part names a chapter and season, such as `CH7S4`. The same family in another version is a different class. Entries marked `*` are deprecated.

The grouping goes only by the words in the names.

## List
### Shotguns
| Family | Version and rarity |
| --- | --- |
| `AutoShotgun` | `BR_CH3S1`: Common, Uncommon, Rare, Epic, Legendary, Mythic |
| `BrutusTwinHammerShotguns` | `BR_CH7S1`: Mythic |
| `CerberusModularGatekeeperShotgun` | `BR_CH5S2`: Mythic |
| `ChaosReloaderShotgun` | `BR_CH7S2`: Common, Uncommon, Rare, Epic, Legendary |
| `ChargeShotgun` | `BR_CH2S3`: Common, Uncommon, Rare, Epic, Legendary |
| `CombatShotgun` | `BR_CH1S9`: Rare, Epic, Legendary / `BR_CH2S8`: Uncommon / `BR_CH4S2`: Common |
| `DoubleBarrelShotgun` | `BR_CH1S5`: Epic, Legendary |
| `DragonsBreathShotgun` | `BR_CH6S2`: Epic, Legendary / `BR_CH2S5`: Epic, Legendary |
| `DrumShotgun` | `BR_CH1S9`: Common, Uncommon, Rare / `BR_CH3S2`: Epic, Legendary |
| `EightBitShotgun` | `BR_CH7S4`: Common, Uncommon, Rare, Epic, Legendary |
| `EnhancedDrumShotgun` | `BR_CH4S3`: Mythic |
| `EnhancedHavocShotgun` | `BR_CH4S2`: Mythic |
| `EnhancedInfiltratorPumpShotgun` | `BR_CH4S4`: Mythic |
| `EnhancedOniShotgun` | `BR_CH6S1`: Mythic |
| `EnhancedOutlawShotgun` | `BR_CH6S2`: Mythic |
| `EnhancedSentinelPumpShotgun` | `BR_CH6S1`: Mythic |
| `EnhancedTwinfireAutoShotgun` | `BR_CH6S1`: Mythic |
| `EvoChromeShotgun` | `BR_CH3S4`: Common, Uncommon, Rare, Epic, Legendary, Mythic |
| `ExtendingFocusShotgun` | `BR_CH7S3`: Common, Uncommon, Rare, Epic, Legendary |
| `FrenzyAutoShotgun` | `BR_CH7MS1`: Common, Uncommon, Rare, Epic, Legendary / `Ballistic_V1`: Common |
| `GatekeeperShotgun` | `BR_CH7S2`: Legendary / `BR_CH7S4`: Rare, Epic |
| `HammerPumpShotgun` | `Ballistic_V1`: Common |
| `HavocPumpShotgun` | `BR_CH4S2`: Common, Uncommon, Rare, Epic, Legendary |
| `HeavyShotgun` | `BR_CH3S1`: Common, Uncommon, Rare, Epic, Legendary / `OG_CH1S3`: Epic, Legendary |
| `HeistedAccelerantShotgun` | `BR_CH4S1`: Exotic |
| `HeistedBreacherShotgun` | `BR_CH4S1`: Exotic |
| `HighStakesShotgun` | `BR_CH4S4`: Mythic |
| `InfiltratorPumpShotgun` | `BR_CH4S4`: Common, Uncommon, Rare, Epic, Legendary |
| `IronPumpShotgun` | `BR_CH7S1`: Common, Uncommon, Rare, Epic, Legendary |
| `KitsChargeShotgun` | `BR_CH2S3`: Mythic |
| `LawlessTwinfireSlapShotgun` | `BR_CH6S2`: Exotic |
| `LeverActionShotgun` | `BR_CH2S5`: Common, Uncommon, Rare, Epic, Legendary |
| `MakeshiftShotgun` | `BR_CH2S6`: Common, Uncommon, Rare |
| `MavenAutoShotgun` | `BR_CH4S1`: Common, Uncommon, Rare, Epic, Legendary |
| `MegaloDonsModularCombatShotgun` | `BR_CH5S3`: Mythic |
| `ModularCombatShotgun` | `BR_CH5S3`: Common, Uncommon, Rare, Epic, Legendary |
| `ModularFrenzyAutoShotgun` | `BR_CH5S1`: Common, Uncommon, Rare, Epic, Legendary |
| `ModularGatekeeperShotgun` | `BR_CH5S2`: Common, Uncommon, Rare, Epic, Legendary |
| `ModularHammerPumpShotgun` | `BR_CH5S1`: Common, Uncommon, Rare, Epic, Legendary |
| `ModularSovereignShotgun` | `BR_CH5S4`: Common, Uncommon, Rare, Epic, Legendary |
| `OniShotgun` | `BR_CH6S1`: Common, Uncommon, Rare, Epic, Legendary |
| `OscarsFrenzyAutoShotgun` | `BR_CH7MS1`: Mythic |
| `OscarsModularFrenzyAutoShotgun` | `BR_CH5S1`: Mythic |
| `OutlawShotgun` | `BR_CH6S2`: Common, Uncommon, Rare, Epic, Legendary |
| `OverclockedEightBitShotgun` | `BR_CH7S4`: Exotic |
| `OverpoweredPumpShotgun` | `BR_CH7S4`: Exotic |
| `PinpointIronPumpShotgun` | `BR_CH7S1`: Mythic |
| `PrimalShotgun` | `BR_CH2S6`: Uncommon, Rare, Epic, Legendary |
| `PrimeShotgun` | `BR_CH3S3`: Common, Uncommon, Rare, Epic, Legendary, Mythic |
| `PumpShotgun` | `BR_PreSeason`: Uncommon, Rare / `BR_CH1S6`: Epic, Legendary / `BR_CH2S1`: Common / `BR_CH7S4`: Epic, Legendary / `OG_CH1S1`: Common, Uncommon / `BR_CH4MS1`: Common*, Uncommon*, Rare*, Epic*, Legendary* / `OG_CH1S3`: Rare / `OG_CH1S6`: Epic, Legendary |
| `RangerShotgun` | `BR_CH3S2`: Common, Uncommon, Rare, Epic, Legendary |
| `ReacherExtendingShotgun` | `BR_CH7S3`: Mythic |
| `SentinelPumpShotgun` | `BR_CH6S1`: Common, Uncommon, Rare, Epic, Legendary |
| `SharpToothShotgun` | `BR_CH4S3`: Uncommon, Rare, Epic, Legendary |
| `SovereignShotgun` | `BR_CH7S1`: Common, Uncommon, Rare, Epic, Legendary |
| `SpireAssassinsPrimalShotgun` | `BR_CH2S6`: Mythic |
| `StrikerPumpShotgun` | `BR_CH3S1`: Common, Uncommon, Rare, Epic, Legendary, Mythic |
| `SweeperShotgun` | `BR_CH6S4`: Common, Uncommon, Rare, Epic, Legendary, Mythic |
| `TacticalShotgun` | `BR_PreSeason`: Common, Uncommon, Rare / `BR_CH1S9`: Epic, Legendary / `BR_CH6MS2`: Epic, Legendary |
| `ThunderShotgun` | `BR_CH4S1`: Common, Uncommon, Rare, Epic, Legendary |
| `TwinfireAutoShotgun` | `BR_CH6S1`: Common, Uncommon, Rare, Epic, Legendary |
| `TwinHammerShotguns` | `BR_CH7S1`: Common, Uncommon, Rare, Epic, Legendary |
| `TwinSiphonShotguns` | `BR_CH7S2`: Exotic |
| `TwoShotShotgun` | `BR_CH3S3`: Common, Uncommon, Rare, Epic, Legendary, Mythic |
| `UnstableFrostfireShotgun` | `BR_CH6S3`: Exotic |
| `UnstableYoinkShotgun` | `BR_CH6S3`: Exotic |
| `WoodStakeShotgun` | `BR_CH4S4`: Rare, Epic, Legendary |

### Sniper rifles
| Family | Version and rarity |
| --- | --- |
| `AutomaticSniperRifle` | `BR_CH1SX`: Rare, Epic, Legendary / `BR_CH2S5`: Uncommon |
| `BoltActionSniperRifle` | `BR_PreSeason`: Rare, Epic, Legendary / `BR_CH2S1`: Common, Uncommon |
| `BoomSniperRifle` | `BR_CH2S5`: Exotic |
| `DragonsBreathSniper` | `BR_CH2S5`: Exotic |
| `EnhancedFalconEyeSniper` | `BR_CH6S2`: Mythic |
| `FalconEyeSniper` | `BR_CH6S2`: Common, Uncommon, Rare, Epic, Legendary |
| `HeavyImpactSniperRifle` | `BR_CH5S3`: Rare, Epic, Legendary |
| `HeavySniperRifle` | `BR_CH1S5`: Epic, Legendary / `BR_CH3S3`: Mythic |
| `HunterBoltActionSniper` | `BR_CH3S1`: Common, Uncommon, Rare, Epic, Legendary |
| `HuntingRifle` | `BR_CH1S3`: Uncommon, Rare / `BR_CH2S3`: Epic, Legendary / `BR_CH6S1`: Uncommon, Rare, Mythic |
| `ReaperModularSniperRifle` | `BR_CH5S1`: Uncommon, Rare, Epic, Legendary |
| `ReaperSniperRifle` | `BR_CH7S2`: Legendary / `BR_CH7S4`: Rare, Epic / `Ballistic_V1`: Common |
| `SemiAutoSniperRifle` | `BR_PreSeason`: Uncommon, Rare / `BR_CH2S2`: Epic, Legendary |
| `SovereignSniper` | `Ballistic_V1`: Common |
| `StormScoutSniperRifle` | `BR_CH1S9`: Epic, Legendary |
| `SuppressedSniperRifle` | `BR_CH1S7`: Epic, Legendary / `BR_CH2S2`: Rare |
| `VengefulSniperRifle` | `BR_CH7S1`: Uncommon, Rare, Epic, Legendary |

### Submachine guns
| Family | Version and rarity |
| --- | --- |
| `BigfootsFlexSMG` | `BR_CH7S1`: Mythic |
| `BonerattlerSMG` | `BR_CH7S4`: Uncommon, Rare, Epic, Legendary |
| `BurstSMG` | `BR_CH1S9`: Common, Uncommon, Rare |
| `ChargeSMG` | `BR_CH3S3`: Common, Uncommon, Rare, Epic, Legendary, Mythic |
| `CombatSMG` | `BR_CH3S2`: Common, Uncommon, Rare, Epic, Legendary, Mythic |
| `CompactSMG` | `BR_CH1S5`: Epic, Legendary / `BR_CH6MS2`: Uncommon, Rare |
| `DualMicroSMGs` | `BR_CH5S4`: Common, Uncommon, Rare, Epic, Legendary / `BR_CH7S1`: Common, Uncommon, Rare, Epic, Legendary |
| `EnhancedCompactSMG` | `BR_CH6MS2`: Mythic |
| `EnhancedSurgefireSMG` | `BR_CH6S1`: Mythic |
| `EradicatorShadowPrecisionSMG` | `BR_CH6S4`: Exotic |
| `FlexSMG` | `BR_CH7S1`: Common, Uncommon, Rare, Epic, Legendary |
| `GunnarsStingerSMG` | `BR_CH3S1`: Mythic |
| `HadesModularHarbingerSMG` | `BR_CH5S2`: Mythic |
| `HeistedBlinkMagSMG` | `BR_CH4S1`: Exotic |
| `HeistedRunNGunSMG` | `BR_CH4S1`: Exotic |
| `HoloRushSMG` | `BR_CH7S1`: Common, Uncommon, Rare, Epic, Legendary |
| `HyperSMG` | `Ballistic_V1`: Common |
| `InkquisitorsSuppressedSMG` | `BR_CH3S4`: Mythic |
| `MachinePistol` | `Ballistic_V1`: Common |
| `MachineSMG` | `BR_CH3S1`: Common, Uncommon, Rare, Epic, Legendary |
| `MakeshiftSubmachineGun` | `BR_CH2S6`: Common, Uncommon, Rare |
| `MarkerBonerattlerSMG` | `BR_CH7S4`: Exotic |
| `ModularHarbingerSMG` | `BR_CH5S2`: Common, Uncommon, Rare, Epic, Legendary |
| `ModularHyperSMG` | `BR_CH5S1`: Common, Uncommon, Rare, Epic, Legendary |
| `ModularThunderBurstSMG` | `BR_CH5S1`: Common, Uncommon, Rare, Epic, Legendary |
| `NightRoseVeiledPrecisionSMG` | `BR_CH6S1`: Mythic |
| `PrimalSMG` | `BR_CH2S6`: Uncommon, Rare, Epic, Legendary |
| `RapidFireSMG` | `BR_CH2S2`: Uncommon, Rare / `BR_CH2S3`: Common, Epic, Legendary / `BR_CH3S4`: Mythic |
| `ScopedBurstSMG` | `BR_CH4S4`: Common, Uncommon, Rare, Epic, Legendary |
| `StingerSMG` | `BR_CH3S1`: Common, Uncommon, Rare, Epic, Legendary |
| `SubmachineGun` | `BR_CH1S5`: Common, Uncommon, Rare / `BR_CH2S1`: Epic, Legendary / `BR_CH4S2`: Epic, Legendary / `OG_CH1S1`: Common, Uncommon, Rare / `BR_CH4MS1`: Common*, Uncommon*, Rare* |
| `SuppressedSubmachineGun` | `BR_PreSeason`: Common, Uncommon, Rare / `BR_CH3S4`: Epic, Legendary |
| `SurgefireSMG` | `BR_CH6S1`: Common, Uncommon, Rare, Epic, Legendary |
| `TacticalSubmachineGun` | `BR_PreSeason`: Uncommon, Rare, Epic / `BR_CH1SX`: Legendary |
| `ThornesScopedBurstSMG` | `BR_CH4S4`: Mythic |
| `ThunderBurstSMG` | `Ballistic_V1`: Common |
| `TwinMagSMG` | `BR_CH4S1`: Common, Uncommon, Rare, Epic, Legendary |
| `ValeriasModularHyperSMG` | `BR_CH5S1`: Mythic |
| `VeiledPrecisionSMG` | `BR_CH6S1`: Common, Uncommon, Rare, Epic, Legendary / `Ballistic_V1`: Common |
| `YuleTroopersHoloRushSMG` | `BR_CH7S1`: Mythic |

### Pistols and revolvers
| Family | Version and rarity |
| --- | --- |
| `BankShotPistol` | `BR_CH7S3`: Uncommon, Rare, Epic, Legendary, Mythic |
| `BaronsDoubleDownPistol` | `BR_CH6S2`: Mythic |
| `CombatPistol` | `BR_CH2S8`: Common, Uncommon, Rare, Epic, Legendary |
| `DualPistols` | `BR_CH1S4`: Rare, Epic / `BR_CH2S6`: Common, Uncommon, Legendary |
| `DualSuppressedPistols` | `BR_CH3S1`: Uncommon, Rare, Epic, Legendary |
| `EnhancedHyperburstPistol` | `BR_CH6S3`: Mythic |
| `EnhancedWreckerRevolver` | `BR_CH6S4`: Mythic |
| `EradicatorMarksmanWreckerRevolver` | `BR_CH6S4`: Exotic |
| `FlashlightPistol` | `Creative_V1`: Rare |
| `FlintKnockPistol` | `BR_CH1S8`: Common, Uncommon |
| `HammerRevolver` | `BR_CH7S2`: Uncommon, Rare, Epic, Legendary, Mythic |
| `HandCannon` | `BR_CH1S3`: Epic, Legendary / `BR_CH2S2`: Rare / `Ballistic_V1`: Common |
| `HyperburstPistol` | `BR_CH6S3`: Common, Uncommon, Rare, Epic, Legendary |
| `KillswitchRevolvers` | `BR_CH6S3`: Rare, Epic, Legendary |
| `KillswitchsRevolvers` | `BR_CH6S3`: Mythic |
| `LawfulExplosiveMammothPistol` | `BR_CH7S2`: Exotic |
| `LawlessExplosiveMammothPistol` | `BR_CH6S2`: Exotic |
| `LockOnPistol` | `BR_CH4S2`: Rare |
| `MakeshiftRevolver` | `BR_CH2S6`: Common, Uncommon, Rare |
| `MammothPistol` | `BR_CH4S3`: Common, Uncommon, Rare, Epic, Legendary |
| `ModularConductorHandCannon` | `BR_CH5S3`: Mythic |
| `ModularHandCannon` | `BR_CH5S2`: Rare, Epic, Legendary |
| `ModularMonarchPistol` | `BR_CH5S4`: Common, Uncommon, Rare, Epic, Legendary |
| `ModularRangerPistol` | `BR_CH5S1`: Common, Uncommon, Rare, Epic, Legendary |
| `OverdriveTacticalPistol` | `BR_CH7S1`: Mythic |
| `Pistol` | `BR_CH4MS1`: Common, Uncommon, Rare / `BR_CH7S2`: Common, Uncommon, Rare, Epic, Legendary |
| `PrimalPistol` | `BR_CH2S6`: Uncommon, Rare, Epic, Legendary |
| `RangerPistol` | `Ballistic_V1`: Common |
| `Revolver` | `BR_PreSeason`: Common, Uncommon, Rare / `BR_CH1S9`: Epic, Legendary / `OG_CH1S1`: Common, Uncommon, Rare, Epic, Legendary / `BR_CH4MS1`: Common*, Uncommon*, Rare*, Epic*, Legendary* |
| `ScopedRevolver` | `BR_CH1S7`: Epic, Legendary |
| `SemiAutoPistol` | `BR_PreSeason`: Common, Uncommon, Rare / `BR_CH2S1`: Epic, Legendary |
| `SemiAutoSuppressedPistol` | `BR_CH1S2`: Rare, Epic / `BR_CH3S1`: Uncommon, Legendary |
| `SidearmPistol` | `BR_CH3S1`: Common, Uncommon, Rare, Epic, Legendary |
| `SuppressedPistol` | `BR_CH4S4`: Common, Uncommon, Rare, Epic, Legendary / `BR_CH6S2`: Mythic |
| `TacticalPistol` | `BR_CH4S1`: Common, Uncommon, Rare, Epic, Legendary, Mythic / `BR_CH7S1`: Common, Uncommon, Rare, Epic, Legendary |
| `UnstableVoltageBurstPistol` | `BR_CH6S3`: Exotic |
| `WreckerRevolver` | `BR_CH6S4`: Common, Uncommon, Rare, Epic, Legendary |

### Rifles
| Family | Version and rarity |
| --- | --- |
| `AresModularWarforgedAssaultRifle` | `BR_CH5S2`: Mythic |
| `AssaultRifle` | `BR_PreSeason`: Common, Uncommon, Rare, Epic, Legendary / `BR_CH4S1`: Common, Uncommon, Rare, Epic, Legendary |
| `BalloonPopperAssaultRifle` | `BR_CH7S4`: Exotic |
| `BurstAR` | `Ballistic_V1`: Common |
| `BurstAssaultRifle` | `BR_PreSeason`: Common, Uncommon, Rare / `BR_CH1S4`: Epic, Legendary / `OG_CH1S1`: Common, Uncommon, Rare, Epic, Legendary / `BR_CH4MS1`: Common*, Uncommon*, Rare*, Epic*, Legendary* |
| `BurstPulseRifle` | `BR_CH2S7`: Exotic |
| `ChaosExploderRifle` | `BR_CH7S3`: Common, Uncommon, Rare, Epic, Legendary |
| `CobraDMR` | `BR_CH3S4`: Common, Uncommon, Rare, Epic, Legendary, Mythic |
| `CollateralDamageAssaultRifle` | `BR_CH6S2`: Common, Uncommon, Rare, Epic, Legendary |
| `CombatAssaultRifle` | `BR_CH2S8`: Common, Uncommon, Rare, Epic, Legendary / `BR_CH7S2`: Common, Uncommon, Rare, Epic, Legendary |
| `CubeRifle` | `BR_CH7S2`: Epic, Legendary, Mythic |
| `DarkVoyagersChaosRifle` | `BR_CH7S3`: Mythic |
| `DeadeyeAssaultRifle` | `BR_CH7S1`: Common, Uncommon, Rare, Epic, Legendary |
| `DeadeyeDMR` | `BR_CH6S3`: Common, Uncommon, Rare, Epic, Legendary |
| `DiamondsThermalDMR` | `BR_CH4S4`: Mythic |
| `DMR` | `BR_CH3S3`: Common, Uncommon, Rare, Epic, Legendary, Mythic |
| `EnforcerAR` | `BR_CH7S1`: Common, Uncommon, Rare, Epic, Legendary / `Ballistic_V1`: Common |
| `EnhancedAssaultRifle` | `BR_CH6S4`: Mythic |
| `EnhancedCollateralDamageAR` | `BR_CH6S2`: Mythic |
| `EnhancedFlapJackRifle` | `BR_CH4S3`: Mythic |
| `EnhancedFuryAssaultRifle` | `BR_CH6S1`: Mythic |
| `EnhancedHoloTwisterAssaultRifle` | `BR_CH6S1`: Mythic |
| `EnhancedSpireRifle` | `BR_CH6S3`: Mythic |
| `EradicatorHopRockFuryAssaultRifle` | `BR_CH6S4`: Exotic |
| `EradicatorOXRRifle` | `BR_CH6S4`: Exotic |
| `EvoChromeBurstRifle` | `BR_CH3S4`: Common, Uncommon, Rare, Epic, Legendary, Mythic |
| `ExCaliberRifle` | `BR_CH4S1`: Common, Uncommon, Rare, Epic, Legendary |
| `ExplosiveRepeaterRifle` | `BR_CH4S3`: Common, Uncommon, Rare, Epic, Legendary, Mythic |
| `FlapjackRifle` | `BR_CH4S3`: Common, Uncommon, Rare, Epic, Legendary |
| `FuryAssaultRifle` | `BR_CH6S1`: Common, Uncommon, Rare, Epic, Legendary |
| `HammerAssaultRifle` | `BR_CH3S3`: Common, Uncommon, Rare, Epic, Legendary, Mythic |
| `HavocSuppressedAssaultRifle` | `BR_CH4S2`: Common, Uncommon, Rare, Epic, Legendary, Mythic |
| `HeartsHavocSuppressedRifle` | `BR_CH4S4`: Mythic |
| `HeavyAssaultRifle` | `BR_CH1S6`: Rare, Epic, Legendary / `BR_CH1S8`: Common, Uncommon |
| `HeistedExplosiveAssaultRifle` | `BR_CH4S1`: Exotic |
| `HighcardsHavocSuppressedRifle` | `BR_CH4S2`: Mythic |
| `HoloTwisterAssaultRifle` | `BR_CH6S1`: Common, Uncommon, Rare, Epic, Legendary |
| `HuntmasterSabersThermalRifle` | `BR_CH3S2`: Mythic |
| `HushsDeadeyeAssaultRifle` | `BR_CH7S1`: Mythic |
| `InfantryRifle` | `BR_CH1S7`: Common, Uncommon, Rare / `BR_CH1S8`: Epic, Legendary / `BR_CH6MS2`: Epic, Legendary |
| `KorsDeadeyeDMR` | `BR_CH6S3`: Mythic |
| `LawfulAccelerantHoloTwisterAR` | `BR_CH7S2`: Exotic |
| `LawfulHeavyImpactTrackingRifle` | `BR_CH7S2`: Exotic |
| `LawlessAccelerantHoloTwisterAR` | `BR_CH6S2`: Exotic |
| `LawlessFinalMarkRifle` | `BR_CH6S2`: Exotic |
| `LawlessHeavyImpactTrackingRifle` | `BR_CH6S2`: Exotic |
| `LawlessStinkRifle` | `BR_CH6S2`: Exotic |
| `LawlessTrinityAssaultRifle` | `BR_CH6S2`: Exotic |
| `LeverActionRifle` | `BR_CH2S5`: Uncommon, Rare, Epic, Legendary |
| `LockOnAssaultRifle` | `BR_CH7S1`: Common, Uncommon, Rare, Epic, Legendary |
| `MakeshiftRifle` | `BR_CH2S6`: Common, Uncommon, Rare |
| `MeowsclesPeowPeowRifle` | `BR_CH2S2`: Mythic |
| `MKAlphaAssaultRifle` | `BR_CH4S2`: Common, Uncommon, Rare, Epic, Legendary |
| `MKSevenAssaultRifle` | `BR_CH3S1`: Common, Uncommon, Rare, Epic, Legendary |
| `ModularCombatAssaultRifle` | `BR_CH5S3`: Common, Uncommon, Rare, Epic, Legendary |
| `ModularEnforcerAR` | `BR_CH5S1`: Common, Uncommon, Rare, Epic, Legendary |
| `ModularHuntressDMR` | `BR_CH5S2`: Uncommon, Rare, Epic, Legendary |
| `ModularNemesisAR` | `BR_CH5S1`: Common, Uncommon, Rare, Epic, Legendary |
| `ModularStrikerAR` | `BR_CH5S1`: Common, Uncommon, Rare, Epic, Legendary |
| `ModularStrikerBurstRifle` | `BR_CH5S4`: Common, Uncommon, Rare, Epic, Legendary |
| `ModularTacticalAssaultRifle` | `BR_CH5S2`: Common, Uncommon, Rare, Epic, Legendary |
| `ModularWarforgedAssaultRifle` | `BR_CH5S2`: Common, Uncommon, Rare, Epic, Legendary |
| `ModularZeusHuntressDMR` | `BR_CH5S2`: Mythic |
| `MontaguesModularNemesisAR` | `BR_CH5S1`: Mythic |
| `NemesisAR` | `BR_CH7S2`: Common, Uncommon, Rare, Epic, Legendary / `Ballistic_V1`: Common |
| `NishasModularStrikerAR` | `BR_CH5S1`: Mythic |
| `OceansBurstAssaultRifle` | `BR_CH2S3`: Mythic |
| `OverclockedPulseRifle` | `BR_CH4S2`: Mythic |
| `OverdrivePulseRifle` | `BR_CH7S2`: Exotic |
| `OXRRifle` | `BR_CH6S4`: Common, Uncommon, Rare, Epic, Legendary, Mythic |
| `PrimalRifle` | `BR_CH2S6`: Uncommon, Rare, Epic, Legendary |
| `PulseRifle` | `BR_CH2S7`: Rare, Epic, Legendary / `BR_CH7S2`: Uncommon |
| `RangerAssaultRifle` | `BR_CH3S1`: Common, Uncommon, Rare, Epic, Legendary, Mythic |
| `RedEyeAssaultRifle` | `BR_CH4S1`: Common, Uncommon, Rare, Epic, Legendary |
| `ReliksMKAlphaAssaultRifle` | `BR_CH4S2`: Mythic |
| `ScopedAssaultRifle` | `BR_PreSeason`: Uncommon, Rare / `BR_CH2S4`: Epic, Legendary |
| `SidewaysRifle` | `BR_CH2S8`: Common, Uncommon, Rare, Epic, Legendary, Mythic |
| `SkyesAssaultRifle` | `BR_CH2S2`: Mythic |
| `SlonesBurstAssaultRifle` | `BR_CH2S8`: Mythic |
| `SlonesPulseRifle` | `BR_CH2S7`: Mythic |
| `SlonesStrikerBurstRifle` | `BR_CH3S2`: Mythic |
| `SpireGuardiansPrimalAssaultRifle` | `BR_CH2S6`: Mythic |
| `SpireRifle` | `BR_CH6S3`: Common, Uncommon, Rare, Epic, Legendary |
| `StrikerAR` | `BR_CH6MS2`: Common, Uncommon, Rare, Epic, Legendary / `Ballistic_V1`: Common |
| `StrikerBurstRifle` | `BR_CH3S2`: Common, Uncommon, Rare, Epic, Legendary, Mythic / `BR_CH7S4`: Rare, Epic, Legendary |
| `SuppressedAssaultRifle` | `BR_CH1S5`: Epic, Legendary / `BR_CH2S2`: Rare / `BR_CH6MS2`: Common, Uncommon |
| `SurgicalBurstRifle` | `BR_CH7S3`: Common, Uncommon, Rare, Epic, Legendary |
| `TacticalAssaultRifle` | `BR_CH1S9`: Rare, Epic, Legendary / `BR_CH4S1`: Common, Uncommon / `BR_CH7S1`: Common, Uncommon, Rare, Epic, Legendary |
| `TacticalDMR` | `BR_CH4S4`: Common, Uncommon, Rare, Epic, Legendary |
| `TheAgelessChampionsExCaliberRifle` | `BR_CH4S1`: Mythic |
| `TheFoundationsMKSevenAssaultRifle` | `BR_CH3S1`: Mythic |
| `TheFoundationsRiftRifle` | `BR_CH7S2`: Exotic |
| `TheMachinistsModularCombatAssaultRifle` | `BR_CH5S3`: Mythic |
| `ThermalDMR` | `BR_CH4S3`: Common, Uncommon, Rare, Epic, Legendary, Mythic |
| `ThermalScopedAssaultRifle` | `BR_CH1S4`: Epic, Legendary |
| `TheVoidbladesBurstRifle` | `BR_CH7S3`: Mythic |
| `TwinMagAssaultRifle` | `BR_CH4S4`: Common, Uncommon, Rare, Epic, Legendary |
| `UnstableThunderclapDMR` | `BR_CH6S3`: Exotic |
| `VanguardBurstRifle` | `BR_CH7S3`: Common*, Uncommon*, Rare*, Epic*, Legendary* |
| `Vector7DMR` | `BR_CH7S2`: Rare, Epic, Legendary |

### Machine guns
| Family | Version and rarity |
| --- | --- |
| `AccelerantDrumGun` | `BR_CH7S4`: Exotic |
| `BrutusMinigun` | `BR_CH2S2`: Mythic |
| `DrumGun` | `BR_CH1S4`: Uncommon, Rare / `BR_CH6MS2`: Rare, Epic, Legendary / `BR_CH7S4`: Common, Uncommon / `Ballistic_V1`: Common |
| `JulesDrumGun` | `BR_CH2S3`: Mythic |
| `LightMachineGun` | `BR_CH1S3`: Rare, Epic / `BR_CH3S2`: Common, Uncommon, Legendary |
| `MidasDrumGun` | `BR_CH2S2`: Mythic |
| `MidasGildedEyeDrumGun` | `BR_CH6S2`: Mythic |
| `MidasModularDrumGun` | `BR_CH5S2`: Mythic |
| `Minigun` | `BR_CH1S2`: Epic, Legendary / `BR_CH5S3`: Rare |
| `ModularDrumGun` | `BR_CH5S2`: Rare, Epic, Legendary |
| `ShadowMidasDrumGun` | `BR_CH2S4`: Mythic |
| `SidewaysMinigun` | `BR_CH2S8`: Common, Uncommon, Rare, Epic, Legendary, Mythic |

### Bows and crossbows
| Family | Version and rarity |
| --- | --- |
| `BoomBow` | `BR_CH1S8`: Legendary |
| `Crossbow` | `BR_CH1S3`: Rare, Epic |
| `CupidsCrossbow` | `BR_CH1S2`: Epic |
| `EmpoweredCupidsCrossbow` | `BR_CH7S1`: Mythic |
| `ExoticReconBow` | `BR_CH7S2`: Exotic* |
| `FiendHunterCrossbow` | `BR_CH1S6`: Epic |
| `GrapplerBow` | `BR_CH2S6`: Exotic |
| `MakeshiftBow` | `BR_CH2S6`: Uncommon |
| `MechanicalBow` | `BR_CH2S6`: Rare |
| `MechanicalExplosiveBow` | `BR_CH2S6`: Rare, Epic, Legendary |
| `MechanicalShockwaveBow` | `BR_CH2S6`: Rare, Epic, Legendary |
| `PrimalBow` | `BR_CH2S6`: Rare |
| `PrimalFlameBow` | `BR_CH2S6`: Rare, Epic, Legendary |
| `PrimalStinkBow` | `BR_CH2S6`: Rare, Epic, Legendary |
| `RazsExplosiveBow` | `BR_CH2S6`: Mythic |
| `ReconBow` | `BR_CH7S2`: Exotic |
| `TNTinasKaBoomBow` | `BR_CH2S2`: Mythic |
| `UnstableBow` | `BR_CH2S6`: Exotic |

### Launchers and explosives
| Family | Version and rarity |
| --- | --- |
| `AnvilRocketLauncher` | `BR_CH3S2`: Rare, Epic, Legendary |
| `BurstQuadLauncher` | `BR_CH2S5`: Exotic |
| `EasyRidePumpkinLauncher` | `BR_CH7S4`: Exotic |
| `EggLauncher` | `BR_CH1S3`: Rare, Epic, Legendary / `BR_CH2S6`: Uncommon |
| `EradicatorShockNSlowShockwaveLauncher` | `BR_CH6S4`: Exotic |
| `GrenadeLauncher` | `BR_PreSeason`: Rare, Epic, Legendary |
| `GuidedMissile` | `OG_CH1S3`: Epic, Legendary / `BR_CH4MS1`: Epic*, Legendary* |
| `KitsShockwaveLauncher` | `BR_CH2S3`: Mythic |
| `LawfulShockwaveRocketLauncher` | `BR_CH7S2`: Exotic |
| `LawlessShockwaveRocketLauncher` | `BR_CH6S2`: Exotic |
| `OrangePaintLauncher` | `BR_CH2S2`: Rare |
| `ProximityGrenadeLauncher` | `BR_CH1S9`: Epic, Legendary |
| `PumpkinLauncher` | `BR_CH1S1`: Rare, Epic, Legendary / `BR_CH2S1`: Uncommon / `BR_CH6S4`: Rare, Epic, Legendary |
| `PurplePaintLauncher` | `BR_CH2S2`: Rare |
| `QuadLauncher` | `BR_CH1S6`: Epic, Legendary |
| `RipsawLauncher` | `BR_CH3S3`: Rare |
| `RocketLauncher` | `BR_PreSeason`: Rare, Epic, Legendary / `BR_CH2S1`: Common, Uncommon |
| `ShockwaveLauncher` | `BR_CH2S8`: Legendary / `BR_CH6S4`: Epic |
| `SnowballLauncher` | `BR_CH1S2`: Rare, Epic, Legendary / `BR_CH2S1`: Uncommon |
| `StickyGrenadeLauncher` | `BR_CH4S4`: Epic, Legendary |

### Melee weapons
| Family | Version and rarity |
| --- | --- |
| `BasicHammer` | `Creative_V1`: Common |
| `BasicSword` | `Creative_V1`: Common |
| `Chainsaw` | `BR_CH5S4`: Epic |
| `GrappleBlade` | `BR_CH5S1`: Epic |
| `IceKingsGauntlets` | `BR_CH7S2`: Mythic |
| `InfinityBlade` | `BR_CH1S7`: Mythic |
| `KineticBlade` | `BR_CH4S2`: Rare, Epic |
| `MegaloDonsNitroFists` | `BR_CH5S3`: Mythic |
| `MystGauntlets` | `BR_CH6S3`: Epic |
| `NitroFists` | `BR_CH5S3`: Epic |
| `ShockwaveHammer` | `BR_CH4S1`: Epic |
| `SidewaysScythe` | `BR_CH2S8`: Common, Uncommon, Rare, Epic, Legendary, Mythic |
| `TheAgelessChampionsShockwaveHammer` | `BR_CH4S1`: Mythic |
| `TheKneecapper` | `BR_CH6S2`: Epic |
| `ThornesVampiricBlade` | `BR_CH4S4`: Mythic |
| `TyphoonBlade` | `BR_CH6S1`: Epic, Mythic |

### Others
| Family | Version and rarity |
| --- | --- |
| `ArcLightningGun` | `BR_CH7S1`: Epic, Legendary |
| `AscendedMyst` | `BR_CH6S3`: Legendary |
| `BallisticShield` | `BR_CH5S1`: Epic |
| `BassBoost` | `BR_CH6S3`: Rare, Epic, Mythic |
| `BugBlaster` | `BR_CH6S4`: Rare, Epic, Legendary |
| `ChainsOfHades` | `BR_CH5S2`: Epic |
| `DarkVoyagersObliterator` | `BR_CH7S2`: Mythic |
| `Double` | `BR_CH6S4`: Exotic |
| `DualFiendHunters` | `BR_CH2S8`: Common, Uncommon, Rare, Epic, Legendary |
| `ExoticLeapingLightningGun` | `BR_CH7S2`: Exotic |
| `ExplosiveGooGun` | `BR_CH3S4`: Rare |
| `FireOniMask` | `BR_CH6S1`: Epic |
| `FireworkFlareGun` | `BR_CH3S3`: Rare |
| `FlareGun` | `BR_CH2S3`: Rare |
| `FoundationsPowerGloves` | `BR_CH7S2`: Mythic |
| `HopRockDualies` | `BR_CH2S5`: Exotic |
| `HumanBillsArcLightningGun` | `BR_CH7S1`: Mythic |
| `KineticBoomerang` | `BR_CH4S3`: Epic |
| `KymeraRayGun` | `BR_CH2S7`: Rare, Epic, Legendary |
| `LawlessBlinkPumpDump` | `BR_CH6S2`: Exotic |
| `Leadspitter3000` | `BR_CH6S4`: Epic, Legendary, Mythic |
| `MarksmanSixShooter` | `BR_CH2S6`: Exotic |
| `MidasMasterpiece` | `BR_CH7S4`: Mythic |
| `ModularBoomBolt` | `BR_CH5S3`: Rare, Epic, Legendary |
| `NightHawk` | `BR_CH2S5`: Exotic |
| `PlasmaBurstLaser` | `BR_CH6S2`: Epic |
| `PlasmaCannon` | `BR_CH2S7`: Legendary |
| `PumpDump` | `BR_CH6S2`: Common, Uncommon, Rare, Epic, Legendary, Mythic |
| `RailGun` | `BR_CH2S7`: Rare, Epic, Legendary |
| `ReconScanner` | `BR_CH2S7`: Rare |
| `Recycler` | `BR_CH2S6`: Rare, Epic, Legendary |
| `RingmastersModularBoomBolt` | `BR_CH5S3`: Mythic |
| `RocketDrill` | `BR_CH6S2`: Epic |
| `RocketRam` | `BR_CH4S4`: Rare |
| `SevenClusterCannon` | `BR_CH7S2`: Epic, Legendary |
| `SevenPowerGloves` | `BR_CH7S2`: Epic |
| `ShadowTracker` | `BR_CH2S5`: Exotic |
| `ShogunXsFireOniMask` | `BR_CH6S1`: Mythic |
| `SixShooter` | `BR_CH1S6`: Uncommon, Rare, Epic / `BR_CH7S1`: Legendary |
| `SpireAssassinsRecycler` | `BR_CH2S6`: Mythic |
| `StormScout` | `BR_CH2S5`: Exotic |
| `SuperShredder` | `BR_CH7S2`: Rare, Epic, Legendary |
| `Swarmstrike` | `BR_CH6S4`: Epic, Legendary |
| `TheBigChill` | `BR_CH2S5`: Exotic |
| `TheDub` | `BR_CH2S5`: Exotic |
| `TowHookCannon` | `BR_CH5S3`: Rare |
| `Trouble` | `BR_CH6S4`: Exotic |
| `Zapotron` | `OG_CH1S2`: Legendary / `OG_CH1S1`: Legendary* |
| `ZygAndChoppysRayGun` | `BR_CH2S7`: Mythic |

## Deprecated weapons
If old code still has these names, replace them with the ones on the right.

| Deprecated class | Use instead |
| --- | --- |
| `BurstAssaultRifle_BR_CH4MS1_Common` | `BurstAssaultRifle_OG_CH1S1_Common` |
| `BurstAssaultRifle_BR_CH4MS1_Uncommon` | `BurstAssaultRifle_OG_CH1S1_Uncommon` |
| `BurstAssaultRifle_BR_CH4MS1_Rare` | `BurstAssaultRifle_OG_CH1S1_Rare` |
| `BurstAssaultRifle_BR_CH4MS1_Epic` | `BurstAssaultRifle_OG_CH1S1_Epic` |
| `BurstAssaultRifle_BR_CH4MS1_Legendary` | `BurstAssaultRifle_OG_CH1S1_Legendary` |
| `GuidedMissile_BR_CH4MS1_Epic` | `GuidedMissile_OG_CH1S3_Epic` |
| `GuidedMissile_BR_CH4MS1_Legendary` | `GuidedMissile_OG_CH1S3_Legendary` |
| `PumpShotgun_BR_CH4MS1_Common` | `PumpShotgun_OG_CH1S1_Common` |
| `PumpShotgun_BR_CH4MS1_Uncommon` | `PumpShotgun_OG_CH1S1_Uncommon` |
| `PumpShotgun_BR_CH4MS1_Rare` | `PumpShotgun_OG_CH1S3_Rare` |
| `PumpShotgun_BR_CH4MS1_Epic` | `PumpShotgun_OG_CH1S6_Epic` |
| `PumpShotgun_BR_CH4MS1_Legendary` | `PumpShotgun_OG_CH1S6_Legendary` |
| `ExoticReconBow_BR_CH7S2_Exotic` | `ReconBow_BR_CH7S2_Exotic` |
| `Revolver_BR_CH4MS1_Common` | `Revolver_OG_CH1S1_Common` |
| `Revolver_BR_CH4MS1_Uncommon` | `Revolver_OG_CH1S1_Uncommon` |
| `Revolver_BR_CH4MS1_Rare` | `Revolver_OG_CH1S1_Rare` |
| `Revolver_BR_CH4MS1_Epic` | `Revolver_OG_CH1S1_Epic` |
| `Revolver_BR_CH4MS1_Legendary` | `Revolver_OG_CH1S1_Legendary` |
| `SubmachineGun_BR_CH4MS1_Common` | `SubmachineGun_OG_CH1S1_Common` |
| `SubmachineGun_BR_CH4MS1_Uncommon` | `SubmachineGun_OG_CH1S1_Uncommon` |
| `SubmachineGun_BR_CH4MS1_Rare` | `SubmachineGun_OG_CH1S1_Rare` |
| `VanguardBurstRifle_BR_CH7S3_Common` | `SurgicalBurstRifle_BR_CH7S3_Common` |
| `VanguardBurstRifle_BR_CH7S3_Uncommon` | `SurgicalBurstRifle_BR_CH7S3_Uncommon` |
| `VanguardBurstRifle_BR_CH7S3_Rare` | `SurgicalBurstRifle_BR_CH7S3_Rare` |
| `VanguardBurstRifle_BR_CH7S3_Epic` | `SurgicalBurstRifle_BR_CH7S3_Epic` |
| `VanguardBurstRifle_BR_CH7S3_Legendary` | `SurgicalBurstRifle_BR_CH7S3_Legendary` |
| `Zapotron_OG_CH1S1_Legendary` | `Zapotron_OG_CH1S2_Legendary` |

## Related
- [Items](../Items/README.md)
- [fort_inventory_weapon_hotbar_component](../fort_inventory_weapon_hotbar_component/README.md)
- [Hotbar slots](../../../uefn/04_Gameplay_Platform/InventorySlots.md)
