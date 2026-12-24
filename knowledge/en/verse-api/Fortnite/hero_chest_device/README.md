# hero_chest_device

> Summary: An indestructible chest. You can lock it for everyone or for one person, and its rank decides the loot.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it for reward chests that open only for people who meet a condition. Devices that hand out things from inside differ in how they open.

| Scene | Device |
| --- | --- |
| Only people who meet a condition can open it | `hero_chest_device` |
| Break it open, and a teammate comes out | [hive_stash_device](../hive_stash_device/README.md) |
| On the ground for anyone to pick up | [item_spawner_device](../item_spawner_device/README.md) |
| Give it directly to a certain person | [item_granter_device](../item_granter_device/README.md) |

## How to use it
Only the person who eliminated the guardian can open this chest. It closes and refills 60 seconds after it was opened.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

guardian_reward_device := class(creative_device):

    @editable
    Guardian:creature_placer_device = creature_placer_device{}

    @editable
    Chest:hero_chest_device = hero_chest_device{}

    # The longest time to wait for the chest to be opened
    @editable
    MaxOpenWaitSeconds:float = 120.0

    @editable
    RefillSeconds:float = 60.0

    OnBegin<override>()<suspends>:void =
        Chest.LockForAll()
        loop:
            MaybeWinner := Guardian.EliminatedEvent.Await()
            # If a vehicle or the like did it, spawn the guardian again
            if (Winner := MaybeWinner?):
                Chest.Unlock(Winner)
                # Do not wait forever for someone who left without opening it
                race:
                    Chest.OpenEvent.Await()
                    Sleep(MaxOpenWaitSeconds)
                Sleep(RefillSeconds)
                Chest.Reset()
            Guardian.Spawn()
```

The first guardian appears when someone comes near, which is the default of [creature_placer_device](../creature_placer_device/README.md). The code spawns only the later ones. Set its *Despawn Type* to *Do Not Despawn* so that the guardian does not vanish when players walk away.

There are two kinds of lock: the default for everyone, and the state for one person. The basic pattern is to lock the default with `LockForAll` and call `Unlock(Agent)` only for people who qualify.

`Reset` closes the chest, refreshes its loot, and returns everyone to the default lock. The default is locked here, so even someone who opened it before has to beat the guardian again.

### Telling players why it will not open
The text for a locked chest has three parts. Write what the player must do in `LockedDescription`.

```verse
# In the class
HintText<localizes>:message = "Eliminate the guardian in the square to open this."

# In OnBegin
set Chest.LockedDescription = HintText
```

### Changing how good the loot is
Setting `ChestRank` to a [hero_chest_rank](../hero_chest_rank/README.md) changes the loot and the rank shown above the chest. To keep the rank secret until it opens, set `ShowHologram` to `false`.

## Behavior and notes
- `Lock(Agent)` and `Unlock(Agent)` do nothing while the chest is open. To close and lock it again, use `Reset`.
- `Open()` opens it from code. It cannot take the person who opened it, so expect the `?agent` in `OpenEvent` to be empty sometimes.
- `IsLockedForAll[]` checks only the default. To know whether a certain person can open it, use `IsLocked[Agent]`.

## Declaration
```verse
# An indestructible chest that can be locked and unlocked.
hero_chest_device<public> := class<concrete><final>(creative_device_base, enableable):
    # Enable the device, allowing interaction.
    Enable<override>():void = external {}

    # Disable the device. While disabled, the chest can't be interacted with.
    Disable<override>():void = external {}

    # Succeeds if the device is enabled, fails if it's disabled.
    IsEnabled<override>()<transacts><decides>:void = external {}

    # Triggers whenever the chest is opened, returning the `agent` who opened it if applicable.
    OpenEvent<public>:listenable(?agent) = external {}

    # Open the chest.
    Open<public>():void = external {}

    # Succeeds if the chest is currently open, fails if it's closed.
    IsOpen<public>()<transacts><decides>:void = external {}

    # Lock the chest for everyone, and set this chest's default state to Locked.
    LockForAll<public>():void = external {}

    # Unlock the chest for everyone, and set this chest's default state to Unlocked.
    UnlockForAll<public>():void = external {}

    # Succeeds if the chest's default locked state is Locked.
    #  * The default locked state is initialized by the *Start Locked* user option and is overridden by *LockForAll* and *UnlockForAll*.
    IsLockedForAll<public>()<transacts><decides>:void = external {}

    # Lock the chest for `Agent`. Has no effect if the chest is open.
    Lock<public>(Agent:agent):void = external {}

    # Unlock the chest for `Agent`. Has no effect if the chest is open.
    Unlock<public>(Agent:agent):void = external {}

    # Succeeds if the chest is locked for `Agent`.
    IsLocked<public>(Agent:agent)<transacts><decides>:void = external {}

    # Close the chest, refresh its loot, and set the chest to its default locked state for everyone.
    #  * The default locked state is initialized by the *Start Locked* user option and is overridden by *LockForAll* and *UnlockForAll*.
    (/Fortnite.com/Devices/hero_chest_device:)Reset<public>():void = external {}

    # Determines the hologram that appears above the chest, as well as the loot the chest contains.
    #  * From low to high, the ranks are C, B, A, and S.
    var ChestRank<public>:hero_chest_rank = external {}

    # Returns the chest rank as a `string`.
    GetRankAsString<public>():string = external {}

    # Whether to show the rank hologram while the chest is closed.
    var ShowHologram<public>:logic = external {}

    # Main text shown when interacting while the chest is locked.
    #  * The default is 'Rank X Chest' where X is the value of *Rank*.
    var LockedLabel<public>:message = external {}

    # Additional text shown when interacting while the chest is locked.
    #  * By default, this says 'Unable to open'.
    var LockedSublabel<public>:message = external {}

    # Descriptive text shown when interacting while the chest is locked.
    #  * By default, this says 'You cannot open this right now.'.
    var LockedDescription<public>:message = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `OpenEvent` | `listenable(?agent)` | Arrives when the chest opens. Sends who opened it, if known. |
| `ChestRank` | `hero_chest_rank` | The rank. Decides the loot and the hologram above the chest. |
| `ShowHologram` | `logic` | Whether to show the rank hologram while closed. |
| `LockedLabel` | `message` | Main text while locked. The default is `Rank X Chest`. |
| `LockedSublabel` | `message` | Additional text while locked. The default is `Unable to open`. |
| `LockedDescription` | `message` | Descriptive text while locked. The default is `You cannot open this right now.` |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Lets players interact with the chest. |
| `Disable` | Stops players from interacting with the chest. |
| `IsEnabled` | Succeeds if the device is enabled. |
| `Open` | Opens the chest. |
| `IsOpen` | Succeeds if the chest is open. |
| `LockForAll` | Locks the chest for everyone and makes locked the default. |
| `UnlockForAll` | Unlocks the chest for everyone and makes unlocked the default. |
| `IsLockedForAll` | Succeeds if the default is locked. *Start Locked* sets the initial default. |
| `Lock` | Locks the chest for one person. No effect while open. |
| `Unlock` | Unlocks the chest for one person. No effect while open. |
| `IsLocked` | Succeeds if the chest is locked for the person. |
| `Reset` | Closes the chest, refreshes its loot and returns everyone to the default lock. |
| `GetRankAsString` | Returns the rank as a `string`. |
