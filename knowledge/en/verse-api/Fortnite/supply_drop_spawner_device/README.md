# supply_drop_spawner_device

> Summary: Drops a supply crate from the sky on a balloon. It reports when the crate is opened or lands and when the balloon pops, and the crate can be locked.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it for loot that everyone fights over mid-game. Players gather while it floats down, so it also marks a place. To simply give items to a certain player, [item_granter_device](../item_granter_device/README.md) is enough.

## How to use it
A crate drops every two minutes and stays locked for ten seconds after landing. It can be opened for 60 seconds and is then cleared.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

timed_supply_device := class(creative_device):

    @editable
    SupplyDrop:supply_drop_spawner_device = supply_drop_spawner_device{}

    @editable
    IntervalSeconds:float = 120.0

    @editable
    LockedSeconds:float = 10.0

    @editable
    OpenSeconds:float = 60.0

    OnBegin<override>()<suspends>:void =
        loop:
            Sleep(IntervalSeconds)
            SupplyDrop.Spawn()
            SupplyDrop.Lock()
            SupplyDrop.LandingEvent.Await()
            Sleep(LockedSeconds)
            SupplyDrop.Unlock()
            Sleep(OpenSeconds)
            # The next Spawn does nothing while a crate remains
            SupplyDrop.DestroySpawnedDrops()
```

*Spawn Delay* in the Details panel is *Game Start* by default, which drops a crate when the game begins. If that crate is still there, the first `Spawn` in the example does nothing and the code stays waiting for `LandingEvent`. Set it to *Off* to use the device as shown here.

`Spawn` does nothing while an earlier crate exists, so the example clears it with `DestroySpawnedDrops` at the end. `Spawn(Agent)` gives the crate to that player's team by setting *Owning Team*.

Landing takes a while. In v44.00 a crate was still in the air eight seconds after spawning. Wait for `LandingEvent` instead of guessing with `Sleep`. To bring it down fast, `DestroyBalloon` pops the balloon and the crate falls freely.

`Lock` works even right after `Spawn` and still holds after the crate lands (v44.10). Locking it only after landing leaves a moment in which someone could open it, so the example locks it first.

`Lock` only stops players from opening the crate. `Open(Agent)` opens it even while locked.

## Behavior and notes
- Calling `Open` while the crate was still in the air did not send `OpenedEvent` (v44.00). Open it from code after `LandingEvent`.
- `DestroyCrateEvent` also arrives when the crate is opened (v44.10) or cleared with `DestroySpawnedDrops` (v44.00), with an empty `?agent`. To react only to a player destroying it, check that the `?agent` has a value.
- The example can write `LandingEvent.Await()` right after `Spawn` because the crate does not land the moment it spawns. Where the crate may be removed before it lands, add a timeout with `race` so that you do not wait forever.

## Declaration
```verse
# Used to spawn and configure an aerial supply drop that can provide players with customized weapons/supplies.
supply_drop_spawner_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when the balloon on the supply crate is popped.
    # Sends the `?agent` that popped the balloon. If no `agent` popped the balloon returns `false`.
    BalloonPoppedEvent<public>:listenable(?agent) = external {}

    # Signaled when the supply crate is opened.
    # Sends the `agent` that opened the crate.
    OpenedEvent<public>:listenable(agent) = external {}

    # Signaled when the supply crate lands for the first time.
    LandingEvent<public>:listenable(tuple()) = external {}

    # Signaled when the supply crate is destroyed.
    # Sends the destroying `agent`. If no `agent` destroyed the crate then `false` is returned.
    DestroyCrateEvent<public>:listenable(?agent) = external {}

    # Spawns a supply drop provided one hasn't already spawned. *Owning Team* is set to `Agent`'s team.
    Spawn<public>(Agent:agent):void = external {}

    # Spawns a supply drop provided one hasn't already spawned.
    Spawn<public>():void = external {}

    # Destroys the balloon and causes the supply crate to freefall.
    DestroyBalloon<public>():void = external {}

    # Opens the supply crate, ignoring the locked or unlocked state. `Agent` acts as the instigator of the open action.
    Open<public>(Agent:agent):void = external {}

    # Locks the supply crate so `agent`s cannot open it.
    Lock<public>():void = external {}

    # Unlocks the supply crate so `agent`s can open it.
    Unlock<public>():void = external {}

    # Destroys supply drops spawned by this device.
    DestroySpawnedDrops<public>():void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `BalloonPoppedEvent` | `listenable(?agent)` | Signaled when the balloon on the supply crate is popped. Sends the `agent` that popped it, or `false` if there is none. |
| `OpenedEvent` | `listenable(agent)` | Signaled when the supply crate is opened. Sends the `agent` that opened the crate. |
| `LandingEvent` | `listenable(tuple())` | Signaled when the supply crate lands for the first time. |
| `DestroyCrateEvent` | `listenable(?agent)` | Signaled when the supply crate is destroyed. Sends the destroying `agent`, or `false` if there is none. |

## Functions
| Function | Description |
| --- | --- |
| `Spawn` | Spawns a supply drop provided one hasn't already spawned. If you pass `Agent`, *Owning Team* is set to that agent's team. |
| `DestroyBalloon` | Destroys the balloon and causes the supply crate to freefall. |
| `Open` | Opens the supply crate, ignoring the locked or unlocked state. `Agent` acts as the instigator. |
| `Lock` | Locks the supply crate so `agent`s cannot open it. |
| `Unlock` | Unlocks the supply crate so `agent`s can open it. |
| `DestroySpawnedDrops` | Destroys supply drops spawned by this device. |
