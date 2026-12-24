# trigger_device

> Summary: Sends a signal to whatever is connected to it, either when someone steps on it or when your code triggers it.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
It has two uses. One is as a sensor for places where passing through should be enough, such as a floor trap or a goal.

The other is as a relay between Verse and editor settings. When Verse calls `Trigger(Agent)`, every door or sound bound to the trigger's "On Triggered" event in the editor reacts. You can add effects without touching the code, and even drive features that have no Verse function ([event binding patterns](../../../uefn/04_Gameplay_Platform/DeviceEventBindingPatterns.md)).

To know who is inside an area, use [volume_device](../volume_device/README.md). A trigger only reports the moment it fired.

## How to use it
Subscribe to `TriggeredEvent` and write what happens there. It sends `?agent`, not `agent`. When code fires it with `Trigger()` and no argument, there is no "who", so the option is empty.

This alarm sounds by itself every 30 seconds, and also whenever someone steps on it.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

alarm_device := class(creative_device):

    @editable
    AlarmTrigger:trigger_device = trigger_device{}

    @editable
    IntervalSeconds:float = 30.0

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array{AlarmTrigger.TriggeredEvent.Subscribe(OnAlarm)}
        loop:
            Sleep(IntervalSeconds)
            # Nobody caused this one, so no agent is passed
            AlarmTrigger.Trigger()

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnAlarm(MaybeAgent:?agent):void =
        if (Agent := MaybeAgent?):
            Print("Someone stepped on it")
        else:
            Print("The interval elapsed")
```

One function handles both ways of firing. Only the part that depends on a person is separated with `MaybeAgent?`.

If the receiver needs a "who", such as granting an item or a score, fire it with `Trigger(Agent)` from code too. With `Trigger()`, the receiver cannot tell whom to serve.

### Delays and cooldowns
`SetTransmitDelay` is the time between firing and sending the signal. `TriggeredEvent` in Verse is delayed the same way, so a delayed trap needs no `Sleep`. `SetResetDelay` is the time before the trigger can fire again.

### Limiting the count
With `SetMaxTriggerCount`, the trigger stops reacting once the count is used up. For a trap that works once per round, set the limit to 1 and call `Reset()` at the start of the round.

## Behavior and notes
Enabling, the limit and the delays are defined on the parent, [trigger_base_device](../trigger_base_device/README.md).

- Calling `Trigger()` while the device was disabled sent no `TriggeredEvent`, and after `Enable` it did (v43.12). If nothing fires, check first whether the device was left disabled.
- With a limit of 2, three triggers produced two events. After `Reset()` the remaining count was 2 again and it could fire (v44.00). The digest comment says the remaining count goes back to `0`, but here it was 2, the same as the limit.
- The limit can be set up to 20, and `0` means unlimited.
- Subscribe outside failure contexts such as an `if` condition. If the condition fails, the subscription is undone too ([subscription lifetime](../../../uefn/01_VerseLanguage/SubscriptionLifecycle.md)).

## Declaration
```verse
# Used to relay events to other linked devices.
trigger_device<public> := class<concrete><final>(trigger_base_device):
    # Signaled when an `agent` triggers this device.
    # Sends the `agent` that used this device. Returns `false` if no `agent` triggered the action (ex: it was triggered through code).
    TriggeredEvent<public>:listenable(?agent) = external {}

    # Triggers this device with `Agent` being passed as the `agent` that triggered the action. Use an `agent` reference when this device is setup to require one (for instance, you want to trigger the device only with a particular `agent`.
    Trigger<public>(Agent:agent):void = external {}

    # Triggers this device, causing it to activate its `TriggeredEvent` event.
    Trigger<public>():void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `TriggeredEvent` | `listenable(?agent)` | Signaled when an `agent` triggers this device. Sends the `agent` that used this device. Returns `false` if no `agent` triggered the action (ex: it was triggered through code). |

## Functions
| Function | Description |
| --- | --- |
| `Trigger` | Triggers this device with `Agent` being passed as the `agent` that triggered the action. Use an `agent` reference when this device is setup to require one (for instance, you want to trigger the device only with a particular `agent`. |

## Related
- [Time a run and keep each player's personal best](../../../uefn/06_Samples/TimeAttack.md)
- [A jump pad that launches players](../../../uefn/06_Samples/JumpPad.md)
