# disguise_device

> Summary: Changes a player's look to one you choose. It also tells you when the disguise is broken and by whom.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it to dress up as a guard in a stealth game, or to make everyone look the same for hide and seek. Only the look changes. To change health or equipment too, combine it with something else such as the Hero device (section 5 of [notes on classic devices](../../../uefn/04_Gameplay_Platform/ClassicDeviceBehaviorNotes.md)).

The look, and what breaks the disguise, are set in the Details panel. By default it breaks when the player takes damage (*Disguise Breaks on Damage*) and when they damage an opponent (*Disguise Breaks on Attack*).

## How to use it
A locker gives the player a disguise, and an alarm goes off if it is broken, for example by being shot.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

infiltration_device := class(creative_device):

    @editable
    Locker:button_device = button_device{}

    @editable
    GuardUniform:disguise_device = disguise_device{}

    @editable
    AlarmTrigger:trigger_device = trigger_device{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array:
            Locker.InteractedWithEvent.Subscribe(OnLockerUsed)
            GuardUniform.BreakDisguiseEvent.Subscribe(OnDisguiseBroken)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnLockerUsed(Agent:agent):void =
        if (Player := player[Agent]):
            GuardUniform.ApplyDisguise(Player)

    # MaybeBreaker is who broke it, or empty
    OnDisguiseBroken(Player:player, MaybeBreaker:?agent):void =
        AlarmTrigger.Trigger(Player)
```

`ApplyDisguise` takes a `player`, so convert the `agent` from an event with `player[Agent]`. It has no effect on players excluded by the device's filters, or on those already in another disguise when you turn off *Replace Existing Disguise* (called *Stomp Existing Disguise* in the digest). `ApplyDisguiseEvent` or `IsDisguiseApplied` tells you that it worked.

### Broken and removed are different events
`BreakDisguiseEvent` is sent when an attack or similar breaks the disguise. `RemoveDisguiseEvent` is sent when you call `RemoveDisguise` or another disguise replaces it. You never get both at once, so attach your "no longer disguised" code to both.

### Handling other disguises too
Functions and events with `Any` in the name also cover disguises from other devices or disguise kits. For a checkpoint that lets through anyone in disguise, use `IsAnyDisguiseApplied`. For this device's uniform only, use `IsDisguiseApplied`.

When this device applies or removes a disguise, both kinds of event arrive: `ApplyDisguiseEvent` with `ApplyAnyDisguiseEvent`, and `RemoveDisguiseEvent` with `RemoveAnyDisguiseEvent` (v44.00). Attaching the same code to both runs it twice.

## Behavior and notes
- Disabling the device leaves existing disguises on. To turn everyone back, call `RemoveDisguise` for each player.
- `ApplyDisguise` has no effect while the device is disabled (v44.00).
- To put the disguise on again at every respawn, set `ShouldApplyDisguiseOnPlayerSpawn` to `true`.

## Declaration
```verse
# Used to apply a cosmetic disguise to the player.
# The disguise to apply is defined on the device, as are the conditions for when the disguise breaks.
disguise_device<public> := class<concrete><final>(creative_device_base, enableable):
    # Applies the disguise to the provided `player`.
    # If the provided `player` does not pass the device's filter settings, or if another disguise is already present and the device's *Stomp Existing Disguise* option is set to false, the disguise will not be applied.
    ApplyDisguise<public>(Player:player):void = external {}

    # Removes the disguise applied by this device, if it exists, from the provided `player`.
    RemoveDisguise<public>(Player:player):void = external {}

    # Removes any applied disguise from `player`.
    # Includes disguises applied by any disguise device, or by a disguise kit.
    RemoveAnyDisguise<public>(Player:player):void = external {}

    # Signaled when a disguise from this device is successfully applied to `player`.
    ApplyDisguiseEvent<public>:listenable(player) = external {}

    # Signaled when any disguise is successfully applied to `player`.
    # Includes disguises applied by any disguise device, or by a disguise kit.
    ApplyAnyDisguiseEvent<public>:listenable(player) = external {}

    # Signaled when a disguise applied by this device on `player` is broken.
    # The second optional `agent` describes who broke the disguise (the damage source if broken by damage or elimination).
    # The conditions triggering a disguise to break are set in the device's user options.
    BreakDisguiseEvent<public>:listenable(tuple(player, ?agent)) = external {}

    # Signaled when any applied disguise on `player` is broken.
    # Includes disguises applied by any disguise device, or by a disguise kit.
    # The second optional `agent` describes who broke the disguise (the damage source if broken by damage or elimination).
    # The conditions triggering a disguise to break are set in the device's user options.
    BreakAnyDisguiseEvent<public>:listenable(tuple(player, ?agent)) = external {}

    # Signaled when a disguise applied by this device on `player` is removed.
    # Removal can occur from calling the *Remove Disguise* function, or from getting replaced by another disguise.
    # This event will not trigger if the disguise is broken.
    RemoveDisguiseEvent<public>:listenable(player) = external {}

    # Signaled when any applied disguise on `player` is removed.
    # Includes disguises applied by any disguise device, or by a disguise kit.
    # Removal can occur from calling the *Remove Disguise* function, or from getting replaced by another disguise.
    # This event will not trigger if the disguise is broken.
    RemoveAnyDisguiseEvent<public>:listenable(player) = external {}

    # Succeeds if the provided `player` has a disguise applied from this device.
    IsDisguiseApplied<public>(Player:player)<transacts><decides>:void = external {}

    # Succeeds if the provided `player` has any disguise applied.
    # Includes disguises applied by any disguise device, or by a disguise kit.
    IsAnyDisguiseApplied<public>(Player:player)<transacts><decides>:void = external {}

    # Maps to the user option for *Should Apply Disguise on Spawn*.
    # If this is true, the device will apply a disguise to the player as soon as they spawn, so long as they pass the device's filter options.
    var ShouldApplyDisguiseOnPlayerSpawn<public>:logic = external {}

    # Enables this device, allowing it to listen for inputs.
    Enable<override>():void = external {}

    # Disables this device, preventing it from listening to inputs.
    # Disguises applied by this device are not removed when the device is disabled.
    Disable<override>():void = external {}

    # Succeeds if the object is enabled, fails if it is disabled.
    IsEnabled<override>()<transacts><decides>:void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `ApplyDisguiseEvent` | `listenable(player)` | Signaled when a disguise from this device is applied to a `player`. |
| `ApplyAnyDisguiseEvent` | `listenable(player)` | Signaled when any disguise is applied to a `player`, including those from other devices or a disguise kit. |
| `BreakDisguiseEvent` | `listenable(tuple(player, ?agent))` | Signaled when a disguise applied by this device is broken. Sends the wearer and the `agent` who broke it, if any. |
| `BreakAnyDisguiseEvent` | `listenable(tuple(player, ?agent))` | Signaled when any disguise is broken. Sends the wearer and the `agent` who broke it, if any. |
| `RemoveDisguiseEvent` | `listenable(player)` | Signaled when a disguise applied by this device is removed or replaced. Not sent when it is broken. |
| `RemoveAnyDisguiseEvent` | `listenable(player)` | Signaled when any disguise is removed or replaced. Not sent when it is broken. |
| `ShouldApplyDisguiseOnPlayerSpawn` | `var logic` | Whether to disguise players automatically when they spawn. Maps to *Should Apply Disguise on Spawn*. |

## Functions
| Function | Description |
| --- | --- |
| `ApplyDisguise` | Applies the disguise to `Player` if they pass the device's filters. |
| `RemoveDisguise` | Removes the disguise applied by this device, if it exists. |
| `RemoveAnyDisguise` | Removes any disguise from `Player`, including those from other devices or a disguise kit. |
| `IsDisguiseApplied` | Succeeds if `Player` has a disguise applied from this device. |
| `IsAnyDisguiseApplied` | Succeeds if `Player` has any disguise applied. |
| `Enable` | Enables this device. |
| `Disable` | Disables this device. Disguises it applied are not removed. |
| `IsEnabled` | Succeeds if the device is enabled, fails if it is disabled. |
