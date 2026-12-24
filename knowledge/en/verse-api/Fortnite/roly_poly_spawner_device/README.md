# roly_poly_spawner_device

> Summary: Spawns a Roly Poly, a creature that players can ride and roll around in.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it for races on a living mount or scenes where players soothe a frightened creature. For ordinary vehicles, use [vehicle_spawner_device](../vehicle_spawner_device/README.md). For enemies and animals, see [choosing an enemy device](../creature_spawner_device/README.md).

One device keeps only one Roly Poly at a time. Place more devices for more of them.

## How to use it
Pressing the button puts the person on a Roly Poly, spawning one first if there is none. If it flees, a new one appears 5 seconds later.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

roly_poly_ride_device := class(creative_device):

    @editable
    CallButton:button_device = button_device{}

    @editable
    Spawner:roly_poly_spawner_device = roly_poly_spawner_device{}

    OnBegin<override>()<suspends>:void =
        set Spawner.UnlimitedEnergy = true
        set Spawner.CanBeFrightened = false
        set Spawner.AutomaticRespawn = true
        set Spawner.RespawnDelay = 5.0
        Spawner.Enable()
        loop:
            Rider := CallButton.InteractedWithEvent.Await()
            if (not Spawner.GetActiveRolyPoly[]?):
                SpawnAndWait()
            Spawner.Ride(Rider)

    SpawnAndWait()<suspends>:void =
        # Wait first, then spawn, so the event is not missed
        race:
            Spawner.SpawnEvent.Await()
            block:
                Spawner.Spawn()
                # Do not wait forever if nothing appears
                Sleep(3.0)
```

Its behavior can be changed through fields in Verse as well as in the settings. The example sets three things.

- `UnlimitedEnergy`: it does not get tired and leave
- `CanBeFrightened`: it does not curl up when attacked
- `AutomaticRespawn` and `RespawnDelay`: the next one appears by itself

`Spawn` is called only when there is no Roly Poly. It dismisses the current one, so calling it every time would remove it even while someone else is riding. The code waits for `SpawnEvent` before calling `Ride`.

`Ride` only tries to seat the person and returns nothing. `RideEvent` tells you that someone is actually riding.

### Working with the current one
To change its health or energy, get the [roly_poly](../roly_poly/README.md) with `GetActiveRolyPoly`. It is `<decides>` and also returns a `?roly_poly`, so you need both `[]` and `?`.

```verse
# Refill its energy during the ride
if (RolyPoly := Spawner.GetActiveRolyPoly[]?):
    set RolyPoly.Energy = 100.0
```

## Behavior and notes
- `Spawn` dismisses the current one first. It does nothing while the spawner is disabled.
- After `Dismiss`, the next one still appears if `AutomaticRespawn` is `true`. To end it for good, call `Disable`.
- `FrightenEvent`, when it curls up, and `SootheEvent`, when it opens again, send a `?agent`.

## Declaration
```verse
# Device for spawning a Roly Poly
roly_poly_spawner_device<public> := class<concrete><final>(creative_device_base, enableable):
    # Enable the spawner. While enabled, the spawner maintains at most one active Roly Poly.
    Enable<override>():void = external {}

    # Disable the spawner: dismiss the active Roly Poly (if 'DismissOnDisabled' is true) and prevent any further spawns.
    # Any pending respawn timers are cancelled.
    Disable<override>():void = external {}

    # Succeeds if the Spawner is enabled, fails if it's disabled.
    IsEnabled<override>()<transacts><decides>:void = external {}

    # If true, when a Roly Poly flees while the spawner is enabled, a new one will spawn after RespawnDelay.
    var AutomaticRespawn<public>:logic = external {}

    # Seconds to wait before respawning after a flee when AutomaticRespawn is true.
    var RespawnDelay<public>:float = external {}

    # If not Never, enabling the spawner immediately spawns a Roly Poly, IfNone will only spawn there is no active Roly Poly.
    var SpawnOnEnabled<public>:spawn_on_enable_behavior = external {}

    # If true, disabling the spawner immediately dismisses the active roly poly.
    var DismissOnDisabled<public>:logic = external {}

    # Determines if Roly Poly will take damage when hit.
    var Invulnerable<public>:logic = external {}

    # Determines how much damage the Roly Poly will take before fleeing.
    var MaxHealth<public>:float = external {}

    # Determines if the Roly Poly will get tired and leave after rolling around.
    var UnlimitedEnergy<public>:logic = external {}

    # Determines the amount of energy the Roly Poly will spawn with.
    var StartingEnergy<public>:float = external {}

    # Determines if the Roly Poly will curl up and hide when attacked.
    var CanBeFrightened<public>:logic = external {}

    # Determines if the Roly Poly will spawn in curled up.
    var StartFrightened<public>:logic = external {}

    # Determines if frightened Roly Poly will open up on its own.
    var SelfSootheEnabled<public>:logic = external {}

    # Determines the time in seconds that the Roly Poly will stay curled up and hide before opening up on its own.
    var SelfSootheTime<public>:float = external {}

    # Determines the time in seconds that the player needs to soothe the Roly Poly before it opens up.
    var SootheTime<public>:float = external {}

    # Determines if the Roly Poly will remove the player when it takes damage.
    var BuckPlayerWhenDamaged<public>:logic = external {}

    # Spawn a Roly Poly now. If one is active, dismiss it first, then spawn.
    # If the spawner is disabled, this call does nothing.
    Spawn<public>():void = external {}

    # Dismiss the active Roly Poly if present.
    # If 'AutomaticRespawn' is true, a respawn timer for 'RespawnDelay' seconds will be created.
    Dismiss<public>():void = external {}

    # Attempt to set 'agent' as the spawned Roly Poly's rider.
    Ride<public>(Agent:agent):void = external {}

    # Signaled when a Roly Poly is spawned or respawned by this device.
    SpawnEvent<public>:listenable(tuple()) = external {}

    # Signaled when a spawned Roly Poly flees.
    FleeEvent<public>:listenable(tuple()) = external {}

    # Signaled when an 'agent' enters a spawned Roly Poly.
    # Sends the 'agent' that entered the Roly Poly.
    RideEvent<public>:listenable(agent) = external {}

    # Signaled when an 'agent' exits a spawned Roly Poly.
    # Sends the 'agent' that exited the Roly Poly.
    DismountEvent<public>:listenable(agent) = external {}

    # Signaled when an 'agent' causes the spawned Roly Poly to curl up and hide.
    FrightenEvent<public>:listenable(?agent) = external {}

    # Signaled when an 'agent' causes the spawned Roly Poly to open up after being scared.
    SootheEvent<public>:listenable(?agent) = external {}

    GetActiveRolyPoly<public>()<transacts><decides>:?roly_poly = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `AutomaticRespawn` | `logic` | Whether a new one appears `RespawnDelay` seconds after it flees. |
| `RespawnDelay` | `float` | Seconds until the next one appears. |
| `SpawnOnEnabled` | `spawn_on_enable_behavior` | Whether enabling spawns one at once. `IfNone` spawns only when none is active. |
| `DismissOnDisabled` | `logic` | Whether disabling dismisses the current one. |
| `Invulnerable` | `logic` | Whether it takes no damage. |
| `MaxHealth` | `float` | How much damage it takes before fleeing. |
| `UnlimitedEnergy` | `logic` | Whether it never gets tired from rolling. |
| `StartingEnergy` | `float` | Its energy when it spawns. |
| `CanBeFrightened` | `logic` | Whether it curls up when attacked. |
| `StartFrightened` | `logic` | Whether it spawns curled up. |
| `SelfSootheEnabled` | `logic` | Whether it opens up on its own. |
| `SelfSootheTime` | `float` | Seconds until it opens on its own. |
| `SootheTime` | `float` | Seconds a player must soothe it before it opens. |
| `BuckPlayerWhenDamaged` | `logic` | Whether it throws its rider off when damaged. |
| `SpawnEvent` | `listenable(tuple())` | Arrives when one is spawned or respawned. |
| `FleeEvent` | `listenable(tuple())` | Arrives when it flees. |
| `RideEvent` | `listenable(agent)` | Sends the person who got on. |
| `DismountEvent` | `listenable(agent)` | Sends the person who got off. |
| `FrightenEvent` | `listenable(?agent)` | Arrives when it curls up. Sends the person who caused it, if any. |
| `SootheEvent` | `listenable(?agent)` | Arrives when it opens up again. Sends the person who soothed it, if any. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables the spawner. |
| `Disable` | Disables the spawner and cancels pending respawns. |
| `IsEnabled` | Succeeds if it is enabled. |
| `Spawn` | Dismisses the current one and spawns a new one. |
| `Dismiss` | Dismisses the current one. |
| `Ride` | Tries to seat the person. |
| `GetActiveRolyPoly` | Returns the current one as a `?roly_poly`. |
