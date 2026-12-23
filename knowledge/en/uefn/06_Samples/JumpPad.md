# A jump pad that launches players

> Summary: For adding jump pads with different strengths per location, configured from Verse.
> Applies to: UEFN v44.10 | Confidence: Unverified (the code is type-checked only; not run in UEFN)

## Problem / Background

Pads can be built from devices alone, but with many pads you have to open and edit each device to tune them.

## Solution

### Sample
(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# Settings for one jump pad
jump_pad_setting := class<concrete>:
    # Where the player steps
    @editable
    Trigger:trigger_device = trigger_device{}

    # Forward push strength
    @editable
    ForwardPower:float = 0.0

    # Upward push strength
    @editable
    UpPower:float = 1500.0

jump_pad_listener := class:
    Owner:jump_pad_device
    Setting:jump_pad_setting

    OnTriggered(MaybeAgent:?agent):void =
        if (Agent := MaybeAgent?):
            Owner.Launch(Agent, Setting)

jump_pad_device := class(creative_device):
    # Device that gives the launch force. All pads share this one
    @editable
    Modulator:movement_modulator_device = movement_modulator_device{}

    @editable
    Pads:[]jump_pad_setting = array{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        # No wait between launches, and no speed effect
        set Modulator.ResetDelay = 0.0
        set Modulator.Speed = false
        for (Setting : Pads):
            Listener := jump_pad_listener{Owner := Self, Setting := Setting}
            set Subscriptions += array{Setting.Trigger.TriggeredEvent.Subscribe(Listener.OnTriggered)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    Launch(Agent:agent, Setting:jump_pad_setting):void =
        Push := movement_modulator_impulse:
            Impulse := vector3{Forward := Setting.ForwardPower, Up := Setting.UpPower}
            ShouldUseInstigatorForward := true
            ShouldApplyUpwardImpulseToProps := false
        # Swap in the strength, then apply it only to the player who stepped
        set Modulator.Impulse = option{Push}
        Modulator.Activate(Agent)
```

### How it flows
1. At the start, the wait time and the speed effect of the shared movement_modulator_device are turned off.
2. Each pad's trigger is subscribed through a `jump_pad_listener` that carries the settings.
3. On a step, that pad's strength is written to `Impulse`.
4. `Activate` is called for the player who stepped, and nobody else.

Triggers answer "where did they step", one device answers "how to launch". Only numbers differ between pads, so a new pad adds a trigger and an element in `Pads`; no device panel has to be tuned again.

### Explanation
#### Group one pad's values in a class
```verse
# fragment
jump_pad_setting := class<concrete>:
    # Where the player steps
    @editable
    Trigger:trigger_device = trigger_device{}
```
With triggers and strengths in separate arrays, one slip in ordering launches a player with another pad's values. In one class they stay paired when you add or remove elements in the editor.

`<concrete>` requires a default for every field. An element added to `Pads` in the editor is built from those defaults ([concrete](../../verse-language/concrete.md)).

#### Let the subscriber remember which pad it is
`TriggeredEvent` sends only a `?agent`. Because `jump_pad_listener` holds the setting and its method is what subscribes, the strength is already at hand when the pad fires, with no index lookup.

`MaybeAgent?` fails when no `agent` is inside. If the trigger fires without one, for example from code, nothing happens ([trigger_device](../../verse-api/Fortnite/trigger_device/README.md)).

#### Turn off leftover effects on the shared device
```verse
# fragment
        set Modulator.ResetDelay = 0.0
        set Modulator.Speed = false
```
`ResetDelay` is the number of seconds before the device can be activated again. All pads share the device, so a remaining delay could keep a player on another pad from launching right after. `Speed` is a `?movement_modulator_speed`, and `false` means no speed effect ([option](../../verse-language/option.md)).

Writing these at the start instead of relying on editor settings keeps the behavior the same after the device is replaced.

#### Do not wait between swapping and applying
```verse
# fragment
        set Modulator.Impulse = option{Push}
        Modulator.Activate(Agent)
```
The device holds only one strength. `Launch` is not `<suspends>`, so no wait can come between these lines, and no other pad's Verse code can step in and overwrite the value ([suspends](../../verse-language/suspends.md)). If you add a `Sleep` here to delay the launch, write `Impulse` after the wait. Writing first and then waiting launches with whatever pad was stepped on in the meantime.

Whether `Activate` uses the `Impulse` value of that moment has not been checked in game.

#### Use a device instead of SetLinearVelocity
`fort_character` also has functions that change velocity directly, but they do nothing when island physics is disabled. On the island tested they did not move the character, on the ground or in the air ([SetLinearVelocity](../../verse-api/Fortnite/fort_character/SetLinearVelocity.md)). That is why this sample goes through a device.

### How to place it

1. Place this creative_device in the level.
2. Place one movement_modulator_device where players cannot step on it and set it to `Modulator`.
3. Place a trigger_device at each jump pad.
4. Add one element per pad to `Pads` and set `Trigger`, `ForwardPower` and `UpPower`. The units have not been confirmed, so try small and large values.

### Variations

#### Launch in the device direction

Set `ShouldUseInstigatorForward` to false to use the device's forward instead of the player's. Use separate devices for pads facing different ways.

```verse
# fragment
ShouldUseInstigatorForward := false
```

#### Launch straight up

Leave `ForwardPower` at 0 and set only `UpPower`. Only the forward and up components of the impulse are used.

#### Also add a short speed boost

`ApplyMovementSpeed` on the same device adds a timed speed effect.

```verse
# fragment
Boost := movement_modulator_speed{SpeedMultiplier := 1.5, Duration := 2.0}
Modulator.ApplyMovementSpeed(Agent, Boost)
```

## Anti-patterns

- The force device also applies its effect when stepped on, so place it where players cannot touch it.
- Whether `Activate` applies the force from a distant device has not been confirmed.

Verification: the sample is type-checked on v44.10. Behavior in UEFN and the fragments are unverified.

## Related
[movement_modulator_device](../../verse-api/Fortnite/movement_modulator_device/README.md) / [CharacterMovementWorkarounds](../04_Gameplay_Platform/CharacterMovementWorkarounds.md) / [SpeedZone](SpeedZone.md)
