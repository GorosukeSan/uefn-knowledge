# item_spawner_device

> Summary: Places a registered item in the world and brings it back some time after it is picked up.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it to put weapons or healing on the map for whoever gets there first. If the receiver is already decided, use [item_granter_device](../item_granter_device/README.md).

If the same item simply comes back at a fixed interval, the Details panel is enough. Use Verse when the item or the interval should change during play.

## How to use it
In this example, every pickup switches to the next item and makes the wait before the next one longer.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

rotating_pickup_device := class(creative_device):

    @editable
    Spawner:item_spawner_device = item_spawner_device{}

    @editable
    FirstWaitSeconds:float = 5.0

    @editable
    AddedWaitSeconds:float = 5.0

    OnBegin<override>()<suspends>:void =
        # This code takes care of the respawn
        Spawner.SetEnableRespawnTimer(false)
        var WaitSeconds:float = FirstWaitSeconds
        loop:
            Spawner.ItemPickedUpEvent.Await()
            Sleep(WaitSeconds)
            Spawner.CycleToNextItem()
            Spawner.SpawnItem()
            set WaitSeconds += AddedWaitSeconds
```

The automatic respawn is turned off with `SetEnableRespawnTimer(false)`, and the code calls `SpawnItem` itself. That leaves the code as the only one deciding what appears and when.

`ItemPickedUpEvent`, `Enable` and `Disable` are defined on the parent, [base_item_spawner_device](../base_item_spawner_device/README.md).

To change only the interval, it is simpler to leave the automatic respawn on and call `SetTimeBetweenSpawns`.

## Behavior and notes
- `SetTimeBetweenSpawns` is the time from a pickup to the next spawn. It is not used while *Respawn Item on Timer* is off.
- By default the respawn was on with 10 seconds. A negative value became 0 seconds (v44.00).

## Declaration
```verse
# Used to configuration and spawn items that players can pick up and use.
item_spawner_device<public> := class<concrete><final>(base_item_spawner_device):
    # Cycles device to next configured item.
    CycleToNextItem<public>():void = external {}

    # Spawns the current item.
    SpawnItem<public>():void = external {}

    # Sets device *Respawn Item on Timer* option (see `SetTimeBetweenSpawns`)
    SetEnableRespawnTimer<public>((local:)Respawn:logic):void = external {}

    # Returns device *Respawn Item on Timer* option (see `SetTimeBetweenSpawns`)
    GetEnableRespawnTimer<public>()<transacts>:logic = external {}

    # Sets the *Time Between Spawns* (in seconds) after an item is collected before the next is spawned, if this device has *Respawn Item on Timer* enabled (see `SetEnableRespawnTimer`)
    SetTimeBetweenSpawns<public>(Time:float):void = external {}

    # Returns the *Time Between Spawns* (in seconds) after an item is collected before the next is spawned, if this device has *Respawn Item on Timer* enabled (see `SetEnableRespawnTimer`)
    GetTimeBetweenSpawns<public>()<transacts>:float = external {}
```

## Functions
| Function | Description |
| --- | --- |
| `CycleToNextItem` | Cycles device to next configured item. |
| `SpawnItem` | Spawns the current item. |
| `SetEnableRespawnTimer` | Sets device *Respawn Item on Timer* option (see `SetTimeBetweenSpawns`) |
| `GetEnableRespawnTimer` | Returns device *Respawn Item on Timer* option (see `SetTimeBetweenSpawns`) |
| `SetTimeBetweenSpawns` | Sets the *Time Between Spawns* (in seconds) after an item is collected before the next is spawned, if this device has *Respawn Item on Timer* enabled (see `SetEnableRespawnTimer`) |
| `GetTimeBetweenSpawns` | Returns the *Time Between Spawns* (in seconds) after an item is collected before the next is spawned, if this device has *Respawn Item on Timer* enabled (see `SetEnableRespawnTimer`) |
