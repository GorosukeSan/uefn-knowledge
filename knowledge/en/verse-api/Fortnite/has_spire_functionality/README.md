# has_spire_functionality

> Summary: The interface shared by the spire devices: spawning, activating and destroying them.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
[overlord_spire_device](../overlord_spire_device/README.md) (a boss) and [scout_spire_device](../scout_spire_device/README.md) (a smaller one with a laser) implement it. You cannot add it to your own class (`<epic_internal>`), but as a parameter type it lets one function handle both.

[spire_spike_device](../spire_spike_device/README.md) has a similar name but does not have this interface.

## How to use it
A spire keeps four separate states.

| State | Meaning | Function |
| --- | --- | --- |
| Enabled | It can react to people coming near | `IsEnabled[]` |
| Spawned | It is visible and has collision | `IsSpawned[]` |
| Activated | Someone entered `ActivationDistance` and it is fighting | `IsActivated[]` |
| Destroyed | Its health reached 0 | `IsDestroyed[]` |

`Spawn` alone does not start the fight. The spire must be enabled, and it activates when someone comes near. This example brings out the spires in a room one by one, moving on each time one is destroyed.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

spire_rush_device := class(creative_device):

    @editable
    StartTrigger:trigger_device = trigger_device{}

    @editable
    Scouts:[]scout_spire_device = array{}

    @editable
    Boss:overlord_spire_device = overlord_spire_device{}

    @editable
    ExitDoor:barrier_device = barrier_device{}

    OnBegin<override>()<suspends>:void =
        StartTrigger.TriggeredEvent.Await()
        for (Scout : Scouts):
            Fight(Scout)
        Fight(Boss)
        ExitDoor.Disable()

    # Bring it out and wait until it is destroyed
    Fight(Spire:has_spire_functionality)<suspends>:void =
        Spire.Reset()
        Spire.Enable()
        Spire.Spawn()
        Spire.DestroyEvent.Await()
```

`Fight` takes the interface, so the same function works for a scout followed by a boss.

It starts with `Reset` because `Spawn` does nothing to a destroyed spire. If the room can be replayed, call it before every spawn.

## Behavior and notes
- **Use `IsDestroyed[]` to find out whether it is destroyed.** The other values differed between the two devices. After `Destroy` in v44.00, `IsSpawned[]` failed for the scout but still succeeded for the overlord. `Health` was not 0 either: the scout returned 50, its health just before, and the overlord returned its maximum, 3000.
- Calling `Spawn` after destruction left both of them destroyed (v44.00).
- `Reset` also leaves them differently. Both returned to full health, but the scout was spawned and the overlord was not (v44.00). Calling `Spawn` after `Reset`, as above, works for both, because `Spawn` does nothing when the spire is already out.

## Declaration
```verse
# An interface for shared functionality between different spire devices
has_spire_functionality<public> := interface<epic_internal>(enableable):
    # Determines the distance where approaching players activate the Spire.
    var ActivationDistance<public>:float

    # If this Spire is currently activated.
    #  * Succeeds if activated. Fails if deactivated
    #  * An activated will react to enemies and take damage
    #  * Becomes activated from being enabled and players entering the `Activation Distance`
    IsActivated<public>()<transacts><decides>:void

    # Triggers when the Spire becomes activated from players entering the `Activation Distance`
    ActivateEvent<public>:listenable(?agent)

    # Triggers when the Spire becomes deactivated, either from players leaving the `Activation Distance`
    DeactivateEvent<public>:listenable(tuple())

    # Spawns the Spire, causing it to become visible and enabling collision
    #  *  Does nothing if the Spire is already spawned or destroyed
    Spawn<public>():void

    # Succeeds if this Spire is in a spawned state. Fails if the Spire is destroyed or has not spawned.
    IsSpawned<public>()<transacts><decides>:void

    # Sets the Spire’s health to zero, destroying it.
    Destroy<public>():void

    # Succeeds if this Spire’s health has reached 0. Fails otherwise
    IsDestroyed<public>()<transacts><decides>:void

    # Triggers when the Spire is destroyed from damage or events
    DestroyEvent<public>:listenable(?agent)

    # Resets the Spire to its initial state.
    (/Fortnite.com/Devices/has_spire_functionality:)Reset<public>():void

    # The maximum health of this Spire.
    var<private> MaxHealth<public>:float

    # The Spire's current health. Clamped between 0 and `MaxHealth`.
    #  * Setting this value does nothing if the Spire is destroyed.
    var Health<public>:float

    # Determines if a Spire-specific icon should be displayed on the map while the Spire is spawned
    var ShowMapIcon<public>:logic
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `ActivationDistance` | `float` | Players coming this close activate it (cm). 500-10000 on both spires. |
| `ActivateEvent` | `listenable(?agent)` | Arrives when someone comes near and it activates. |
| `DeactivateEvent` | `listenable(tuple())` | Arrives when it deactivates, for example when players leave. |
| `DestroyEvent` | `listenable(?agent)` | Arrives when it is destroyed. Sends the `agent` who did it, if any. |
| `MaxHealth` | `float` | The maximum health. |
| `Health` | `float` | The current health. Setting it after destruction does nothing. |
| `ShowMapIcon` | `logic` | Whether to show its icon on the map while spawned. |

## Functions
| Function | Description |
| --- | --- |
| `IsActivated` | Succeeds if it is activated. |
| `Spawn` | Brings it out. Does nothing if it is already out or destroyed. |
| `IsSpawned` | Succeeds if it is spawned. |
| `Destroy` | Destroys it. |
| `IsDestroyed` | Succeeds if it is destroyed. |
| `Reset` | Returns it to its initial state, even after destruction. |
