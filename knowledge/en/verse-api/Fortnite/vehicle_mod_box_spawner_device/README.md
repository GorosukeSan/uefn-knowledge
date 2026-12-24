# vehicle_mod_box_spawner_device

> Summary: Spawns boxes that apply a vehicle mod when a vehicle drives into them. From Verse you can choose the mod, when the box comes back and which vehicle gets what.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it for races with power-ups along the track, or games where players upgrade their vehicle. Without any code, a box appears on its own and comes back some time after it is broken. You need Verse when conditions matter, such as "stronger mods on lap three" or "a different mod for each team".

Choosing a mod by index only works when *Possible Mods* in the Details panel is set to `Custom List`. Index `0` is the first entry.

## How to use it
Here a box does not apply its mod automatically. Instead, each player gets the next mod in the list with every box they break.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Vehicles }
using { /Verse.org/Simulation }

mod_upgrade_device := class(creative_device):

    # Set Possible Mods to Custom List, weakest first
    @editable
    BoxSpawner:vehicle_mod_box_spawner_device = vehicle_mod_box_spawner_device{}

    # Boxes broken by each driver
    var BrokenCounts:[agent]int = map{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        BoxSpawner.SetOverrideModApplyEvent(true)
        set Subscriptions = array{BoxSpawner.ModApplyOverriddenEvent.Subscribe(OnBoxBroken)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnBoxBroken(MaybeDriver:?agent, Vehicle:fort_vehicle, BoxIndex:int):void =
        if (Driver := MaybeDriver?):
            UpgradeIndex := BrokenCounts[Driver] or 0
            if (set BrokenCounts[Driver] = UpgradeIndex + 1) {}
            # List used up: apply the mod that was in the box
            if (BoxSpawner.TryApplyModByVehicle[UpgradeIndex, Vehicle] or BoxSpawner.TryApplyModByVehicle[BoxIndex, Vehicle]) {}
```

*Possible Mods* in the Details panel is *All* by default. Change it to *Custom List* and add the mods in order, so that they can be picked by index.

With `SetOverrideModApplyEvent(true)`, breaking a box no longer applies a mod. `ModApplyOverriddenEvent` arrives instead with the driver, the vehicle and the index. You pick the mod and apply it with `TryApplyModByVehicle`.

`TryApplyModByVehicle` fails if the device is disabled, the device does not use a `Custom List`, or the index is not in the list. In the example it fails once a player has broken more boxes than the list has entries, and the mod from the box is applied instead. Do not write this as `if (not TryApplyModByVehicle[…])`: when the call succeeds, `not` fails and the mod is rolled back.

### Spawning a box with a specific mod
Use `SpawnModBoxByIndex` to replace the box now, or `SetNextModIndex` to keep this box and change only the next one. `CycleToNextValidIndex` steps through the list. If you calculate the index, check it with `IsValidIndex` first.

```verse
if (BoxSpawner.IsValidIndex[NextIndex]):
    BoxSpawner.SpawnModBoxByIndex(NextIndex)
```

Passing an invalid index to `SpawnModBoxByIndex` raises no error and spawns no box (v44.00).

### Changing the respawn time
`SetRespawnTimer` changes both the time left on the running timer and the length of later ones. The default was 30 seconds in v44.00. Removing a box with `DespawnBox` also clears the timer. To get a box again, call `SpawnBox` to spawn one now or `StartSpawnTimer` to wait first. Call `DespawnBox` and the timer functions while the device is enabled.

## Behavior and notes
- Without a `Custom List`, the index in events and from `GetCurrentIndex` is `-1`. Check it before using it as an array index.
- `IsSpawned` kept succeeding for a box that was out when the device was disabled (v44.00). Check `IsEnabled` as well to know whether the box can be used.
- While the device is disabled, `SpawnBox` sends no `BoxSpawnedEvent` and the spawn count does not go up, although `IsSpawned` succeeded. Both worked again when a box was respawned after `Enable` (v44.00).
- `BoxDestroyedEvent` arrives whenever a box is broken, whether or not a mod was applied. Use `ModAppliedEvent` for success, `ModApplyFailedEvent` for failure and `NoModEvent` for a `No Mod` entry. Removing a box with `DespawnBox` does not send `BoxDestroyedEvent`.
- The box name and the tooltip shown to players on foot are limited to 50 characters and cannot contain `{ } < > \ / |`.

## Declaration
```verse
# Used to spawn customizable boxes containing vehicle mods. Hit a box with a vehicle to apply the mod.
vehicle_mod_box_spawner_device<public> := class<concrete><final>(creative_device_base, enableable):
    # Enable the device and start the spawn timer. While enabled, it can spawn vehicle mod boxes, and those boxes can be interacted with.
    Enable<override>():void = external {}

    # Disable the device and clear any active spawn timer. While disabled, it will be hidden and vehicle mod boxes will not spawn.
    Disable<override>():void = external {}

    # Succeeds if the object is enabled, fails if it's disabled.
    IsEnabled<override>()<transacts><decides>:void = external {}

    # Contains the custom settings for *Overall Visual Style*, which can be individually set and returned.
    var<private> ModBoxOverallSettings<public>:vehicle_mod_box_settings = external {}

    # An array containing the custom settings for each entry in the device's custom list.
    #  * Index `0` applies to Custom List Mod 1, index `1` applies to Custom List Mod 2, and so on.
    #  * The contents of each entry in the array can be individually set and returned.
    #  * If *Possible Mods* is not set to `Custom List`, this array will be empty.
    var<private> ModBoxCustomListSettings<public>:[]vehicle_mod_box_settings = external {}

    # Triggers whenever the mod box spawns.
    #  * Returns the index `int` of the chosen mod in the device's list, starting with `0` for Custom List Mod 1.
    # If *Possible Mods* is not set to `Custom List`, `int` will be `-1`.
    BoxSpawnedEvent<public>:listenable(int) = external {}

    # Triggers whenever the mod box is destroyed regardless of whether a mod was applied.
    # Returns tuple:
    #  * 0: The `agent` that triggered this event, if applicable.
    #  * 1: The index `int` of the chosen mod in the device's list, starting with `0` for Custom List Mod 1.
    # If *Possible Mods* is not set to `Custom List`, `int` will be `-1`.
    BoxDestroyedEvent<public>:listenable(tuple(?agent, int)) = external {}

    # Triggers whenever the mod is applied to a vehicle.
    # Returns tuple:
    #  * 0: The `agent` driving the vehicle, if applicable.
    #  * 1: The `fort_vehicle` the mod applied to.
    #  * 2: The index `int` of the chosen mod in the device's list, starting with `0` for Custom List Mod 1.
    # If *Possible Mods* is not set to `Custom List`, `int` will be `-1`.
    ModAppliedEvent<public>:listenable(tuple(?agent, fort_vehicle, int)) = external {}

    # Triggers whenever the mod fails to apply to a vehicle.
    # Returns tuple:
    #  * 0: The `agent` driving the vehicle, if applicable.
    #  * 1: The `fort_vehicle` the mod failed to apply to.
    #  * 2: The index `int` of the chosen mod in the device's list, starting with `0` for Custom List Mod 1.
    # If *Possible Mods* is not set to `Custom List`, `int` will be `-1`.
    ModApplyFailedEvent<public>:listenable(tuple(?agent, fort_vehicle, int)) = external {}

    # Triggers whenever a `No Mod` entry from a custom list tries to apply to a vehicle.
    # Returns tuple:
    #  * 0: The `agent` driving the vehicle, if applicable.
    #  * 1: The `fort_vehicle` that broke the box.
    #  * 2: The index `int` of the specific `No Mod` entry in the device's list, starting with `0` for Custom List Mod 1.
    NoModEvent<public>:listenable(tuple(?agent, fort_vehicle, int)) = external {}

    # If ModAppliedEvent is overridden (see `SetOverrideModApplyEvent`), breaking a mod box triggers this instead of `ModAppliedEvent`, `ModApplyFailEvent`, or `NoModEvent`.
    # Returns tuple:
    #  * 0: The `agent` driving the vehicle, if applicable.
    #  * 1: The `fort_vehicle` the mod would attempt to apply to.
    #  * 2: The index `int` of the chosen mod in the device's list, starting with `0` for Custom List Mod 1.
    # If *Possible Mods* is not set to `Custom List`, `int` will be `-1`.
    ModApplyOverriddenEvent<public>:listenable(tuple(?agent, fort_vehicle, int)) = external {}

    # Spawn a mod box if the device is enabled. If one is already spawned, spawn a new one without triggering `BoxDestroyEvent`.
    SpawnBox<public>():void = external {}

    # Despawn the box and clear the spawn timer without triggering `BoxDestroyEvent`. The respawn hologram will be visible, but will not progress without `StartSpawnTimer`. The device must be enabled.
    DespawnBox<public>():void = external {}

    # Check if this device currently has a spawned mod box.
    IsSpawned<public>()<transacts><decides>:void = external {}

    # Returns the number of times the device has spawned a mod box.
    GetSpawnCount<public>()<transacts>:int = external {}

    # Despawn the box if necessary without triggering `BoxDestroyEvent`, then start the spawn timer. The device must be enabled.
    StartSpawnTimer<public>():void = external {}

    # Returns the total length of the initial spawn timer in seconds, regardless of the timer's current state.
    GetInitialSpawnTimerLength<public>()<transacts>:float = external {}

    # Set the remaining time (in seconds) on the initial spawn timer (clamped to a minimum of `0.0`). The device must be enabled.
    #  * Even if the initial spawn timer is not currently active, this sets its length.
    SetInitialSpawnTimer<public>(Time:float):void = external {}

    # Returns the total length of the respawn timer in seconds, regardless of the timer's current state.
    GetRespawnTimerLength<public>()<transacts>:float = external {}

    # Set the remaining time (in seconds) on the respawn timer (clamped to a minimum of `0.0`). The device must be enabled.
    #  * This also sets the length of this device's future respawn timers.
    SetRespawnTimer<public>(Time:float):void = external {}

    # Returns the remaining time (in seconds) of the device's active spawn timer.
    #  * If there is no active timer, return `0.0`.
    GetActiveTimerRemaining<public>()<transacts>:float = external {}

    # Returns the current index `int` in the device's list of mod boxes. This value is set whenever the device spawns a new mod box.
    #  * The device's list starts with `0` for Custom List Mod 1.
    #  * If *Possible Mods* is not set to `Custom List` or the device has never spawned a mod box, `int` will be `-1`.
    GetCurrentIndex<public>()<transacts>:int = external {}

    # Succeeds if `Index` is a valid entry in the device's list. Fails if `Index` is an invalid entry or *Possible Mods* is not set to `Custom List`.
    IsValidIndex<public>(Index:int)<transacts><decides>:void = external {}

    # Spawn the same mod box this device spawned before the current one. If a mod box is already spawned, despawn that first without triggering `BoxDestroyEvent`.
    #  * Does nothing if this device is disabled or has not spawned more than one mod box.
    SpawnLastChosenMod<public>():void = external {}

    # If the mod box is spawned, respawn it as the previous valid entry in the list without triggering `BoxDestroyEvent`.
    #  * If the mod box is not spawned, that will be the next mod box.
    #  * The list wraps, which means the last index is considered directly before the first index.
    #  * Does nothing if this device is disabled or *Possible Mods* is not set to `Custom List`.
    CycleToPreviousValidIndex<public>():void = external {}

    # If the mod box is spawned, respawn it as the next valid entry in the list without triggering `BoxDestroyEvent`.
    #  * If the mod box is not spawned, that will be the next mod box.
    #  * The list wraps, which means the first index is considered directly after the last index.
    #  * Does nothing if this device is disabled or *Possible Mods* is not set to `Custom List`.
    CycleToNextValidIndex<public>():void = external {}

    # Set the next mod box to spawn to be the one at `Index` in the device's list.
    #  * The first index in the list is `0` for Custom List Mod 1.
    #  * Does nothing if this device is disabled, *Possible Mods* is not set to `Custom List`, or `Index` is invalid.
    SetNextModIndex<public>(Index:int):void = external {}

    # Spawn the mod box at `Index` in the device's list. If a mod box is already spawned, despawn that first without triggering `BoxDestroyEvent`.
    #  * The first index in the list is `0` for Custom List Mod 1.
    #  * Does nothing if this device is disabled, *Possible Mods* is not set to `Custom List`, or `Index` is invalid.
    SpawnModBoxByIndex<public>(Index:int):void = external {}

    # Apply the mod at `Index` in the device's list to the vehicle that `Agent` is riding.
    #  * The first index in the list is `0` for Custom List Mod 1.
    #  * Triggers `ModAppliedEvent`, `ModApplyFailEvent`, and `NoModEvent` as appropriate, regardless of `SetOverrideModApplyEvent`.
    #  * Fails if this device is disabled, *Possible Mods* is not set to `Custom List`, `Index` or `Agent` is invalid, or `Agent` is not riding a vehicle.
    TryApplyModByAgent<public>(Index:int, Agent:agent)<transacts><decides>:void = external {}

    # Apply the mod at `Index` in the device's list to `Vehicle`.
    #  * The first index in the list is `0` for Custom List Mod 1.
    #  * Triggers `ModAppliedEvent`, `ModApplyFailEvent`, and `NoModEvent` as appropriate, regardless of `SetOverrideModApplyEvent`.
    #  * Fails if this device is disabled, *Possible Mods* is not set to `Custom List`, or `Index` or `Vehicle` is invalid.
    #  * `Vehicle` must be an actual `fort_vehicle`. A vehicle spawner device will not be valid.
    #  * `ModApplyOverriddenEvent`, `ModAppliedEvent`, `ModApplyFailEvent`, and `NoModEvent` are a few ways to get a `fort_vehicle` value.
    TryApplyModByVehicle<public>(Index:int, Vehicle:fort_vehicle)<transacts><decides>:void = external {}

    # If `Override` is `true`, destroying the mod box with a vehicle will trigger `ModApplyOverriddenEvent` and a mod will not be applied.
    #  * In this case, destroying the mod box will not trigger `ModAppliedEvent`, `ModApplyFailEvent`, or `NoModEvent`.
    #  * The values returned by `ModApplyOverriddenEvent` can be used for `TryApplyModByAgent` and `TryApplyModByVehicle`, so the event can be handled manually.
    #  * See `ModApplyOverriddenEvent` for more information.
    SetOverrideModApplyEvent<public>(Override:logic):void = external {}

    # Set this device's mod boxes to use the name `Name`
    #  * The displayed name will not exceed 50 characters.
    #  * The following characters are disallowed: {, }, <, >, \, /, and |.
    SetCustomModBoxName<public>(Name:message):void = external {}

    # Reset the names of this device's mod boxes, if the name has been customized.
    ResetModBoxName<public>():void = external {}

    # Set the `Text` of the tooltip that appears when a player gets close to the mod box without a vehicle.
    #  * The displayed text will not exceed 50 characters.
    #  * The following characters are disallowed: {, }, <, >, \, /, and |.
    SetCustomPlayerTooltipText<public>(Text:message):void = external {}

    # Reset the text of the tooltip that appears when a player gets close to the mod box without a vehicle, if it's been customized.
    ResetPlayerTooltip<public>():void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `ModBoxOverallSettings` | `vehicle_mod_box_settings` | The custom settings for *Overall Visual Style*. The colors and icons are held in this [vehicle_mod_box_settings](../vehicle_mod_box_settings/README.md). |
| `ModBoxCustomListSettings` | `[]vehicle_mod_box_settings` | The custom settings for each entry in the list, starting at index `0`. Empty if *Possible Mods* is not set to `Custom List`. |
| `BoxSpawnedEvent` | `listenable(int)` | Triggers whenever the mod box spawns. Sends the index of the mod, or `-1` without a `Custom List`. |
| `BoxDestroyedEvent` | `listenable(tuple(?agent, int))` | Triggers whenever the mod box is destroyed, whether or not a mod was applied. Sends the `agent`, if any, and the index. |
| `ModAppliedEvent` | `listenable(tuple(?agent, fort_vehicle, int))` | Triggers whenever the mod is applied to a vehicle. Sends the driver, if any, the vehicle and the index. |
| `ModApplyFailedEvent` | `listenable(tuple(?agent, fort_vehicle, int))` | Triggers whenever the mod fails to apply to a vehicle. Sends the driver, if any, the vehicle and the index. |
| `NoModEvent` | `listenable(tuple(?agent, fort_vehicle, int))` | Triggers whenever a `No Mod` entry from the list tries to apply to a vehicle. Sends the driver, if any, the vehicle and the index. |
| `ModApplyOverriddenEvent` | `listenable(tuple(?agent, fort_vehicle, int))` | Sent instead of the three events above while `SetOverrideModApplyEvent(true)` is in effect. Sends the driver, if any, the vehicle and the index. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables the device and starts the spawn timer. |
| `Disable` | Disables the device and clears any active spawn timer. |
| `IsEnabled` | Succeeds if the device is enabled, fails if it's disabled. |
| `SpawnBox` | Spawns a mod box now, replacing the current one without triggering `BoxDestroyedEvent`. |
| `DespawnBox` | Despawns the box and clears the spawn timer without triggering `BoxDestroyedEvent`. |
| `IsSpawned` | Succeeds if a mod box is currently spawned. |
| `GetSpawnCount` | Returns the number of times the device has spawned a mod box. |
| `StartSpawnTimer` | Despawns the box if necessary, then starts the spawn timer. |
| `GetInitialSpawnTimerLength` | Returns the total length of the initial spawn timer in seconds. |
| `SetInitialSpawnTimer` | Sets the initial spawn timer in seconds (`0.0` or more). |
| `GetRespawnTimerLength` | Returns the total length of the respawn timer in seconds. |
| `SetRespawnTimer` | Sets the respawn timer in seconds, both for the running timer and later ones. |
| `GetActiveTimerRemaining` | Returns the seconds left on the active spawn timer, or `0.0` if none is running. |
| `GetCurrentIndex` | Returns the index of the current mod box, or `-1` without a `Custom List` or before the first spawn. |
| `IsValidIndex` | Succeeds if `Index` is a valid entry in the list. |
| `SpawnLastChosenMod` | Spawns the same mod box as the one before the current one. Does nothing until the device has spawned more than one. |
| `CycleToPreviousValidIndex` | Switches to the previous valid entry. The list wraps. |
| `CycleToNextValidIndex` | Switches to the next valid entry. The list wraps. |
| `SetNextModIndex` | Sets which entry the next mod box uses. |
| `SpawnModBoxByIndex` | Spawns the mod box at `Index`, replacing the current one. |
| `TryApplyModByAgent` | Applies the mod at `Index` to the vehicle `Agent` is riding. Fails if they are not in a vehicle. |
| `TryApplyModByVehicle` | Applies the mod at `Index` to `Vehicle`, which must be a `fort_vehicle`, not a spawner device. |
| `SetOverrideModApplyEvent` | While `true`, breaking a box applies no mod and only sends `ModApplyOverriddenEvent`. |
| `SetCustomModBoxName` | Sets the name of this device's mod boxes (up to 50 characters). |
| `ResetModBoxName` | Resets the customized name. |
| `SetCustomPlayerTooltipText` | Sets the tooltip shown when a player gets close without a vehicle (up to 50 characters). |
| `ResetPlayerTooltip` | Resets the customized tooltip. |

## Related
- [vehicle_mod_box_settings](../vehicle_mod_box_settings/README.md)
- [vehicle_spawner_device](../vehicle_spawner_device/README.md)
