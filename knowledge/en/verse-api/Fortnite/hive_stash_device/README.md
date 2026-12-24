# hive_stash_device

> Summary: A strange organic container that players break or open. Guards or NPCs can be rescued from it, and it can drop items.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it to rescue a captured teammate. For a chest with a lock, use [hero_chest_device](../hero_chest_device/README.md), which also compares the choices.

## How to use it
To put someone inside, link a [guard_spawner_device](../guard_spawner_device/README.md) or [npc_spawner_device](../npc_spawner_device/README.md) with `SetLinkedSpawner`. When the stash opens, the spawner fires and the new guard climbs off the stash.

In this example the rescued guard joins your side.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

rescue_mission_device := class(creative_device):

    @editable
    Stash:hive_stash_device = hive_stash_device{}

    @editable
    AllySpawner:guard_spawner_device = guard_spawner_device{}

    OnBegin<override>()<suspends>:void =
        AllySpawner.SetGuardsHireable()
        Stash.SetLinkedSpawner(AllySpawner)
        set Stash.HiveStashStyle = hive_stash_style.Trapped
        MaybeRescuer := Stash.OpenEvent.Await()
        Stash.RescueAnimationEndEvent.Await()
        # Who opened it is not always known
        if (Rescuer := MaybeRescuer?):
            AllySpawner.Hire(Rescuer)
```

On the guard spawner, turn off *Spawn on Timer* and set *Spawn Count* to 1. If it spawns on a timer, guards appear at the spawner before anyone opens the stash. The default count is 4.

`CanDropItems` is `true` by default, so items come out along with the guard. Set it to `false` to release only the guard.

The code hires at `RescueAnimationEndEvent` rather than `RescueEvent`, so that the guard finishes climbing down before following you.

`HiveStashStyle` changes only the look. Even with [hive_stash_style](../hive_stash_style/README.md) set to `Trapped`, nobody comes out unless a spawner is linked. The other way round, an empty-looking stash can release an enemy.

### Putting a companion inside
`SetLinkedSpawnerFromAgent[Agent]` finds the spawner that created that `agent` and links it. It fails when

- the `agent` did not come from a guard or NPC spawner (a player, for example), or
- it has already been eliminated.

After an elimination it is too late, so link while the companion is still with you.

```verse
# Remember where the companion came from
if (Stash.SetLinkedSpawnerFromAgent[Companion]):
    set Stash.HiveStashStyle = hive_stash_style.Trapped
```

### Bringing in someone who already exists
`RescueAgent(Agent)` does not spawn anyone. It teleports an existing `agent` to the stash. A closed stash bursts open first, without firing the linked spawner, and the link is kept. Nothing happens for someone who cannot be teleported, such as a person who left the game.

## Behavior and notes
- Rescued guards and NPCs count toward the spawner's own limits. If the stash opens and nobody appears, check the spawner's limit.
- `Disable` stops interaction only. Damage still lowers the health and can open it. To protect it fully, also set `CanBeDamaged` to `false`.
- `Reset` closes the stash, restores full health and returns the look and item settings to their initial values. It does not work while the rescue animation is playing.
- The spawner link survives `Reset`. To remove it, set `ShouldKeepLinkOnReset` to `false` or call `ClearSpawnerLink`.
- The climbing animation may not work properly on skeletons other than the average player's. Set `ShouldPlayRescuedAnimation` to `false` to skip it.

## Declaration
```verse
# A strange organic object that may have something or someone inside of it.
hive_stash_device<public> := class<concrete><final>(creative_device_base, enableable, healthful):
    # Enable the device, allowing players to interact with it.
    Enable<override>():void = external {}

    # Disable the device, preventing players from interacting with it. Changes to health and state, such as those caused by damage, can still be applied.
    Disable<override>():void = external {}

    # Succeeds if the device is enabled, fails if it's disabled.
    IsEnabled<override>()<transacts><decides>:void = external {}

    # Get the device's current health.
    GetHealth<override>()<transacts>:float = external {}

    # Set the device's current health.
    SetHealth<override>(Health:float)<transacts>:void = external {}

    # Get the device's current maximum health.
    GetMaxHealth<override>()<transacts>:float = external {}

    # Set the device's current maximum health.
    SetMaxHealth<override>(MaxHealth:float)<transacts>:void = external {}

    # Triggers whenever the hive stash is opened, returning the instigating `agent` if applicable.
    OpenEvent<public>:listenable(?agent) = external {}

    # Triggers whenever an `agent` is rescued, either by the hive stash opening with a linked spawner, or by calling `RescueAgent` while the hive stash is closed.
    #  * Returns the rescued `agent`.
    RescueEvent<public>:listenable(agent) = external {}

    # Triggers when the rescue animation ends.
    #  * Returns the rescued `agent`.
    RescueAnimationEndEvent<public>:listenable(agent) = external {}

    # If `Agent` was spawned by a `guard_spawner_device` or `npc_spawner_device`, link the hive stash to that spawner. This overrides the hive stash's existing link if one exists.
    #  * Fails if `Agent` is not from a `guard_spawner_device` or `npc_spawner_device`, or if `Agent` was already eliminated.
    #  * If the hive stash opens with a linked spawner, trigger the spawner and rescue the resulting `agent` from the hive stash.
    #  * The rescued `agent` respects its spawner's events, functions, spawn count, and spawn limits.
    SetLinkedSpawnerFromAgent<public>(Agent:agent)<transacts><decides>:void = external {}

    # Link the hive stash to `GuardSpawner`. This overrides the hive stash's existing link if one exists.
    #  * If the hive stash opens with a linked spawner, trigger the spawner and rescue the resulting `agent` from the hive stash.
    #  * The rescued `agent` respects its spawner's events, functions, spawn count, and spawn limits.
    SetLinkedSpawner<public>(GuardSpawner:guard_spawner_device):void = external {}

    # Link the hive stash to `NPCSpawner`. This overrides the hive stash's existing link if one exists.
    #  * If the hive stash opens with a linked spawner, trigger the spawner and rescue the resulting `agent` from the hive stash.
    #  * The rescued `agent` respects its spawner's events, functions, spawn count, and spawn limits.
    SetLinkedSpawner<public>(NPCSpawner:npc_spawner_device):void = external {}

    # Clear the link between the hive stash and a spawner device.
    ClearSpawnerLink<public>():void = external {}

    # Succeeds if the device currently has a linked spawner, fails otherwise.
    HasLinkedSpawner<public>()<transacts><decides>:void = external {}

    # Open the hive stash. If a spawner is linked, trigger it and rescue the resulting `agent` from the hive stash.
    #  * When the `agent` is rescued, if `ShouldPlayRescuedAnimation` is `true`, they will play a short animation to get off the hive stash.
    Open<public>():void = external {}

    # Succeeds if the hive stash is currently open, fails otherwise.
    IsOpen<public>()<transacts><decides>:void = external {}

    # Teleport `Agent` to the hive stash. If `ShouldPlayRescuedAnimation` is `true`, they will play a short animation to get off the hive stash.
    #  * If the hive stash is closed, it will burst open first, ignoring a linked spawner. This will not clear a linked spawner.
    #  * Has no effect if `Agent` cannot be teleported for any reason, such as not being in the game anymore.
    RescueAgent<public>(Agent:agent):void = external {}

    # Reset the hive stash. This closes it, sets it to full health, and sets `ShouldPlayRescuedAnimation`, `CanBeDamaged`, `CanDropItems`, `InteractTextOverride`, and `HiveStashStyle` to their initial values.
    #  * This can also clear the link to a spawner depending on `ShouldKeepLinkOnReset`.
    #  * The hive stash will not reset if the rescue animation is currently playing.
    (/Fortnite.com/Devices/hive_stash_device:)Reset<public>():void = external {}

    # Whether to keep or clear a spawner link when `Reset` is called. Links can always be cleared with `ClearSpawnerLink`.
    #  * `true` by default.
    var ShouldKeepLinkOnReset<public>:logic = external {}

    # Whether an `agent` spawned from registered data or teleported by `FreeAgent` plays a short animation to get them off the hive stash.
    #  * The animation may not work properly on skeletons other than the average player skeleton.
    #  * `true` by default.
    var ShouldPlayRescuedAnimation<public>:logic = external {}

    # Whether the hive stash can be damaged.
    #  * `true` by default.
    var CanBeDamaged<public>:logic = external {}

    # Whether the hive stash drops items when opened. This can happen in addition to an `agent` being rescued.
    #  * `true` by default.
    var CanDropItems<public>:logic = external {}

    # If set, this overrides the text shown when interacting while the hive stash is closed.
    var InteractTextOverride<public>:message = external {}

    # Determines what players can see inside the hive stash, as well as its interaction text. This does not affect what comes out of the hive stash when it opens.
    # See `SetLinkedSpawner` and `SetLinkedSpawnerFromAgent` for more information.
    #  * `Empty` shows nothing and says `Break Open`.
    #  * `Loot` shows a chest and says `Break Open`.
    #  * `Trapped` shows a floating character and says `Rescue`.
    var HiveStashStyle<public>:hive_stash_style = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `OpenEvent` | `listenable(?agent)` | Arrives when the stash opens. Sends who opened it, if known. |
| `RescueEvent` | `listenable(agent)` | Sends the rescued `agent`, both from a linked spawner and from `RescueAgent` on a closed stash. |
| `RescueAnimationEndEvent` | `listenable(agent)` | Sends the `agent` whose rescue animation ended. |
| `ShouldKeepLinkOnReset` | `logic` | Whether `Reset` keeps the spawner link. `true` by default. |
| `ShouldPlayRescuedAnimation` | `logic` | Whether rescued agents play the climbing animation. `true` by default. |
| `CanBeDamaged` | `logic` | Whether it can take damage. `true` by default. |
| `CanDropItems` | `logic` | Whether it also drops items when opened. `true` by default. |
| `InteractTextOverride` | `message` | Replaces the interaction text shown while closed. |
| `HiveStashStyle` | `hive_stash_style` | What is visible inside, and the interaction text. Does not change the contents. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Lets players interact with it. |
| `Disable` | Stops interaction. It can still take damage. |
| `IsEnabled` | Succeeds if the device is enabled. |
| `GetHealth` | Returns the current health. |
| `SetHealth` | Sets the current health. |
| `GetMaxHealth` | Returns the maximum health. |
| `SetMaxHealth` | Sets the maximum health. |
| `SetLinkedSpawnerFromAgent` | Links the spawner that created the `agent`. Fails for players and for eliminated agents. |
| `SetLinkedSpawner` | Links a guard or NPC spawner, replacing any existing link. |
| `ClearSpawnerLink` | Clears the spawner link. |
| `HasLinkedSpawner` | Succeeds if a spawner is linked. |
| `Open` | Opens it. A linked spawner fires and its agent is rescued. |
| `IsOpen` | Succeeds if it is open. |
| `RescueAgent` | Teleports an existing `agent` to the stash, opening it first if closed. |
| `Reset` | Closes it, restores full health and returns settings to their initial values. |
