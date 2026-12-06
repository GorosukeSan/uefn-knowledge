# vehicle_mod_box_spawner_device

> Summary: Used to spawn customizable boxes containing vehicle mods. Hit a box with a vehicle to apply the mod.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Used to spawn customizable boxes containing vehicle mods. Hit a box with a vehicle to apply the mod.
vehicle_mod_box_spawner_device<public> := class<concrete><final>(creative_device_base, enableable):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `ModBoxOverallSettings` | `var<private> ModBoxOverallSettings<public>:vehicle_mod_box_settings = external {}` | Contains the custom settings for *Overall Visual Style*, which can be individually set and returned. |
| `ModBoxCustomListSettings` | `var<private> ModBoxCustomListSettings<public>:[]vehicle_mod_box_settings = external {}` | An array containing the custom settings for each entry in the device's custom list. * Index `0` applies to Custom List Mod 1, index `1` applies to Custom List M |
| `BoxSpawnedEvent` | `BoxSpawnedEvent<public>:listenable(int) = external {}` | Triggers whenever the mod box spawns. * Returns the index `int` of the chosen mod in the device's list, starting with `0` for Custom List Mod 1. If *Possible Mo |
| `BoxDestroyedEvent` | `BoxDestroyedEvent<public>:listenable(tuple(?agent, int)) = external {}` | Triggers whenever the mod box is destroyed regardless of whether a mod was applied. Returns tuple: * 0: The `agent` that triggered this event, if applicable. * |
| `ModAppliedEvent` | `ModAppliedEvent<public>:listenable(tuple(?agent, fort_vehicle, int)) = external {}` | Triggers whenever the mod is applied to a vehicle. Returns tuple: * 0: The `agent` driving the vehicle, if applicable. * 1: The `fort_vehicle` the mod applied t |
| `ModApplyFailedEvent` | `ModApplyFailedEvent<public>:listenable(tuple(?agent, fort_vehicle, int)) = external {}` | Triggers whenever the mod fails to apply to a vehicle. Returns tuple: * 0: The `agent` driving the vehicle, if applicable. * 1: The `fort_vehicle` the mod faile |
| `NoModEvent` | `NoModEvent<public>:listenable(tuple(?agent, fort_vehicle, int)) = external {}` | Triggers whenever a `No Mod` entry from a custom list tries to apply to a vehicle. Returns tuple: * 0: The `agent` driving the vehicle, if applicable. * 1: The |
| `ModApplyOverriddenEvent` | `ModApplyOverriddenEvent<public>:listenable(tuple(?agent, fort_vehicle, int)) = external {}` | If ModAppliedEvent is overridden (see `SetOverrideModApplyEvent`), breaking a mod box triggers this instead of `ModAppliedEvent`, `ModApplyFailEvent`, or `NoMod |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enable the device and start the spawn timer. While enabled, it can spawn vehicle mod boxes, and those boxes can be inter |
| [Disable](Disable.md) | Disable the device and clear any active spawn timer. While disabled, it will be hidden and vehicle mod boxes will not sp |
| [IsEnabled](IsEnabled.md) | Succeeds if the object is enabled, fails if it's disabled. |
| [SpawnBox](SpawnBox.md) | Spawn a mod box if the device is enabled. If one is already spawned, spawn a new one without triggering `BoxDestroyEvent |
| [DespawnBox](DespawnBox.md) | Despawn the box and clear the spawn timer without triggering `BoxDestroyEvent`. The respawn hologram will be visible, bu |
| [IsSpawned](IsSpawned.md) | Check if this device currently has a spawned mod box. |
| [GetSpawnCount](GetSpawnCount.md) | Returns the number of times the device has spawned a mod box. |
| [StartSpawnTimer](StartSpawnTimer.md) | Despawn the box if necessary without triggering `BoxDestroyEvent`, then start the spawn timer. The device must be enable |
| [GetInitialSpawnTimerLength](GetInitialSpawnTimerLength.md) | Returns the total length of the initial spawn timer in seconds, regardless of the timer's current state. |
| [SetInitialSpawnTimer](SetInitialSpawnTimer.md) | Set the remaining time (in seconds) on the initial spawn timer (clamped to a minimum of `0.0`). The device must be enabl |
| [GetRespawnTimerLength](GetRespawnTimerLength.md) | Returns the total length of the respawn timer in seconds, regardless of the timer's current state. |
| [SetRespawnTimer](SetRespawnTimer.md) | Set the remaining time (in seconds) on the respawn timer (clamped to a minimum of `0.0`). The device must be enabled. * |
| [GetActiveTimerRemaining](GetActiveTimerRemaining.md) | Returns the remaining time (in seconds) of the device's active spawn timer. * If there is no active timer, return `0.0`. |
| [GetCurrentIndex](GetCurrentIndex.md) | Returns the current index `int` in the device's list of mod boxes. This value is set whenever the device spawns a new mo |
| [IsValidIndex](IsValidIndex.md) | Succeeds if `Index` is a valid entry in the device's list. Fails if `Index` is an invalid entry or *Possible Mods* is no |
| [SpawnLastChosenMod](SpawnLastChosenMod.md) | Spawn the same mod box this device spawned before the current one. If a mod box is already spawned, despawn that first w |
| [CycleToPreviousValidIndex](CycleToPreviousValidIndex.md) | If the mod box is spawned, respawn it as the previous valid entry in the list without triggering `BoxDestroyEvent`. * If |
| [CycleToNextValidIndex](CycleToNextValidIndex.md) | If the mod box is spawned, respawn it as the next valid entry in the list without triggering `BoxDestroyEvent`. * If the |
| [SetNextModIndex](SetNextModIndex.md) | Set the next mod box to spawn to be the one at `Index` in the device's list. * The first index in the list is `0` for Cu |
| [SpawnModBoxByIndex](SpawnModBoxByIndex.md) | Spawn the mod box at `Index` in the device's list. If a mod box is already spawned, despawn that first without triggerin |
| [TryApplyModByAgent](TryApplyModByAgent.md) | Apply the mod at `Index` in the device's list to the vehicle that `Agent` is riding. * The first index in the list is `0 |
| [TryApplyModByVehicle](TryApplyModByVehicle.md) | Apply the mod at `Index` in the device's list to `Vehicle`. * The first index in the list is `0` for Custom List Mod 1. |
| [SetOverrideModApplyEvent](SetOverrideModApplyEvent.md) | If `Override` is `true`, destroying the mod box with a vehicle will trigger `ModApplyOverriddenEvent` and a mod will not |
| [SetCustomModBoxName](SetCustomModBoxName.md) | Set this device's mod boxes to use the name `Name` * The displayed name will not exceed 50 characters. * The following c |
| [ResetModBoxName](ResetModBoxName.md) | Reset the names of this device's mod boxes, if the name has been customized. |
| [SetCustomPlayerTooltipText](SetCustomPlayerTooltipText.md) | Set the `Text` of the tooltip that appears when a player gets close to the mod box without a vehicle. * The displayed te |
| [ResetPlayerTooltip](ResetPlayerTooltip.md) | Reset the text of the tooltip that appears when a player gets close to the mod box without a vehicle, if it's been custo |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `State as placed (enabled, spawned, index, spawn count, timer)` → `enabled=true spawned=true index=-1 count=1 initial=0.000000 respawn=30.000000 timer=0.000000`
