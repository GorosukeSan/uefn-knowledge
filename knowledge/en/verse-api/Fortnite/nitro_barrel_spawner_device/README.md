# nitro_barrel_spawner_device

> Summary: Spawns a barrel that explodes after being launched and applies Nitro to those around it.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it along a vehicle course or to shake up a crowded fight. For an explosion that deals damage, [wilds_plant_device](../wilds_plant_device/README.md) compares the options.

## How to use it
This barrel flies a little farther after every explosion.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

growing_barrel_device := class(creative_device):

    @editable
    Barrel:nitro_barrel_spawner_device = nitro_barrel_spawner_device{}

    @editable
    StepMultiplier:float = 0.25

    OnBegin<override>()<suspends>:void =
        Barrel.AllowRespawn()
        Barrel.SetRespawnDelay(10.0)
        var Force:float = 1.0
        loop:
            Barrel.SetLaunchForceMultiplier(Force)
            Barrel.ExplodedEvent.Await()
            set Force = Min(Force + StepMultiplier, 2.0)
```

The multiplier is clamped between 0.25 and 2.0, so it stops at double. The example applies the same limit with `Min` to keep its own value in range.

### Stopping the respawn
After `DisallowRespawn`, no new barrel appears. That also holds if you call it while a respawn is counting down.

## Behavior and notes
- The respawn delay can be 0 to 1000 seconds. Calling `SetRespawnDelay` during a countdown changes that countdown too.
- `Disable` removes the current barrel and resets the respawn delay. `Enable` spawns a new barrel.

## Declaration
```verse
# Used to create an environmental prop that applies Nitro to those around it when it is destroyed.
nitro_barrel_spawner_device<public> := class<concrete><final>(creative_device_base):
    # Triggers when an `agent` launches the barrel. Sends the launching `agent`.If the launcher is a non-agent, sends `false`.
    LaunchedEvent<public>:listenable(?agent) = external {}

    # Triggers when the barrel explodes after being launched. Sends the launching `agent`.If the launcher is a non-agent, sends `false`.
    ExplodedEvent<public>:listenable(?agent) = external {}

    # Enables and shows the barrel.Enabling the device when it's disabled will spawn a new barrel.
    Enable<public>():void = external {}

    # Disables and hides the barrel.Disabling the device will remove an existing barrel and reset the respawn delay.
    Disable<public>():void = external {}

    # Succeeds if the barrel is enabled and visible.
    IsEnabled<public>()<transacts><decides>:void = external {}

    # Sets the multiplier applied to the force used when launching.This is clamped between `0.25` and `2.0`.
    SetLaunchForceMultiplier<public>(LaunchForceMultiplier:float):void = external {}

    # Returns the force multiplier to launch the barrel.
    GetLaunchForceMultiplier<public>():float = external {}

    # Allows the barrel to respawn after it explodes, waiting *RespawnDelay* seconds.
    AllowRespawn<public>():void = external {}

    # Prevents the barrel from respawning.The *RespawnDelay* countdown will not start. If the countdown has already started, the barrel will not respawn when it ends.
    DisallowRespawn<public>():void = external {}

    # Succeeds if the barrel has respawn allowed.
    IsRespawnAllowed<public>()<transacts><decides>:void = external {}

    # Sets the delay time to respawn the barrel, clamped between `0.0` and `1000.0` seconds.This will override the delay timer if set during the delay countdown.
    SetRespawnDelay<public>(RespawnDelay:float):void = external {}

    # Returns the delay between exploding and respawning (if allowed), in seconds.
    GetRespawnDelay<public>():float = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `LaunchedEvent` | `listenable(?agent)` | Arrives when the barrel is launched. Sends `false` if no `agent` did it. |
| `ExplodedEvent` | `listenable(?agent)` | Arrives when the launched barrel explodes. Sends whoever launched it. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables and shows the barrel. |
| `Disable` | Disables and removes the barrel. |
| `IsEnabled` | Succeeds if the barrel is enabled and visible. |
| `SetLaunchForceMultiplier` | Sets the launch force multiplier (0.25-2.0). |
| `GetLaunchForceMultiplier` | Returns the launch force multiplier. |
| `AllowRespawn` | Lets the barrel respawn after it explodes. |
| `DisallowRespawn` | Prevents the barrel from respawning. |
| `IsRespawnAllowed` | Succeeds if respawning is allowed. |
| `SetRespawnDelay` | Sets the seconds between exploding and respawning (0-1000). |
| `GetRespawnDelay` | Returns the seconds between exploding and respawning. |
