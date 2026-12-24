# powerup_device

> Summary: The parent type for powerups that give an effect when picked up. It holds what they share: spawning, removing, duration and granting directly.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
You cannot create this type directly (`<epic_internal>`). In `@editable`, use the type for the effect you want.

- [damage_amplifier_powerup_device](../damage_amplifier_powerup_device/README.md): increases damage dealt
- [health_powerup_device](../health_powerup_device/README.md): restores health or shield
- [stat_powerup_device](../stat_powerup_device/README.md): raises or lowers a stat
- [grind_powerup_device](../grind_powerup_device/README.md): lets players slide on any surface
- [visual_effect_powerup_device](../visual_effect_powerup_device/README.md): adds a look such as a glow or an outline

## How to use it
You can place a powerup for players to pick up, or grant it from code. This example does the latter and skips players who already have the effect.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

blessing_device := class(creative_device):

    @editable
    ShrineButton:button_device = button_device{}

    @editable
    Blessing:damage_amplifier_powerup_device = damage_amplifier_powerup_device{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        Blessing.SetDuration(15.0)
        set Subscriptions = array{ShrineButton.InteractedWithEvent.Subscribe(OnPrayed)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnPrayed(Agent:agent):void =
        if (not Blessing.HasEffect[Agent]):
            Blessing.Pickup(Agent)
```

`Pickup(Agent)` gives the player the same effect as picking it up. The powerup also appears on the island, so place it out of reach if only code should grant it. To let players find it, `Spawn` it and learn who took it from `ItemPickedUpEvent`.

### Duration
A new `SetDuration` value applies from the next time the effect is given. It does not change the time for players who already have it.

`GetRemainingTime(Agent)` returns the time left, with two special values: `-1.0` means no time limit and `0.0` means the player does not have the effect. If you show the time as a bar, handle these two first.

`HasEffect` also succeeds for an effect of the same type given by another device.

### Taking it off early
`Clear(Agent)` removes the effect from one player. It is available for projects uploaded with v41.20 or later.

`Pickup()` without a player and `ClearForAll()` only work when *Apply To* in the Details panel is *All Players*.

## Declaration
```verse
# Base class for various powerup devices offering common events like `ItemPickedUpEvent`.
powerup_device<public> := class<abstract><epic_internal>(creative_device_base):
    # Signaled when the powerup is picked up by an `agent`.
    # Sends the `agent` that picked up the powerup.
    ItemPickedUpEvent<public>:listenable(agent) = external {}

    # Spawns the powerup into the experience so users can interact with it.
    Spawn<public>():void = external {}

    # Despawns this powerup from the experience.
    Despawn<public>():void = external {}

    # Updates the *Duration* for this powerup, clamped to the Min and Max defined in the device.
    # Will not apply to any currently applied effects.
    SetDuration<public>(Time:float):void = external {}

    # Returns the *Duration* that this powerup will be active for on any player it is applied to.
    GetDuration<public>()<transacts>:float = external {}

    # If the `Agent` has the effect applied to them, this will return the remaining time the effect has.
    # Returns -1.0 if the effect has an infinite duration.
    # Returns 0.0 if the `Agent` does not have the effect applied.
    GetRemainingTime<public>(Agent:agent)<transacts>:float = external {}

    # Returns the `Agent` has the powerup's effect (or another of the same type) applied to them.
    HasEffect<public>(Agent:agent)<transacts><decides>:void = external {}

    # Succeeds if the powerup is currently spawned.
    IsSpawned<public>()<transacts><decides>:void = external {}

    # Grants this powerup to `Agent`.
    Pickup<public>(Agent:agent):void = external {}

    # Grants this powerup without an agent reference.
    # Requires *Apply To* set to *All Players*.
    Pickup<public>():void = external {}

    @available {MinUploadedAtFNVersion := 4120}
    # Removes the powerup effect from `Agent`.
    Clear<public>(Agent:agent):void = external {}

    # Removes the powerup effect without an agent reference.
    # Requires *Apply To* set to *All Players*.
    ClearForAll<public>():void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `ItemPickedUpEvent` | `listenable(agent)` | Signaled when the powerup is picked up by an `agent`. |

## Functions
| Function | Description |
| --- | --- |
| `Spawn` | Spawns the powerup so users can interact with it. |
| `Despawn` | Despawns this powerup. |
| `SetDuration` | Sets the *Duration*, clamped to the minimum and maximum of the device. Effects already applied do not change. |
| `GetDuration` | Returns the *Duration* that this powerup will be active for. |
| `GetRemainingTime` | Returns the remaining time of the effect on `Agent`, `-1.0` if it is infinite, or `0.0` if not applied. |
| `HasEffect` | Succeeds if `Agent` has this effect, or another of the same type, applied. |
| `IsSpawned` | Succeeds if the powerup is currently spawned. |
| `Pickup` | Grants this powerup to `Agent`. Without an agent, it requires *Apply To* set to *All Players*. |
| `Clear` | Removes the powerup effect from `Agent`. |
| `ClearForAll` | Removes the effect without an agent reference. Requires *Apply To* set to *All Players*. |
