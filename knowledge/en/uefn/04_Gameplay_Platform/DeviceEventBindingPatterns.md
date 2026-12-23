# Event binding between devices and passing the instigator (agent)

> Summary: patterns for when you wire device events to functions with bindings (or mix them with Verse) and the "who" (agent) gets lost, you want to send to everyone at once, or you want different logic per round. Use a `trigger_device` relay and `player_counter_device.TransmitForAllCounted()`.
> Applies to: UEFN v44.00 | Confidence: Unverified (names and types are digest declarations; device settings and behaviour not checked on v44.00)

## Problem / Background
- Binding signals either carry an agent (instigator) or not. Wiring a signal without an agent to a function that needs one, such as granting score or teleporting, does nothing.

## Solution

### 1. Relay through a trigger for functions that cannot take an agent
- Even when the Verse function has no agent argument, some features work with an instigator through editor bindings. Place one `trigger_device`, call `Trigger(Agent)` from Verse, and wire the target feature to that trigger's "On Triggered".
- First check the latest digest to see whether an agent-taking version has been added. If so, you do not need the relay.

### 2. Sending to everyone with an agent
- Activating the player counter's "transmit for all counted players" emits one signal with an agent per counted player. In Verse it is `player_counter_device.TransmitForAllCounted()`.
- A signal is also emitted the moment a late joiner is counted. To emit only on the broadcast, set "transmit when counting/removing players" to "signal only".
- If you can write Verse, looping over `GetCountedAgents()` or `GetPlayers()` with `for` is simpler.

This example calls 1 and 2 from Verse: it passes the person who pressed a button to the relay trigger, then emits a signal for everyone (type-checked, v44.00).

```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

relay_device := class(creative_device):

    @editable
    StartButton:button_device = button_device{}

    # Wire the target feature to this trigger's "On Triggered"
    @editable
    Relay:trigger_device = trigger_device{}

    @editable
    Counter:player_counter_device = player_counter_device{}

    OnBegin<override>()<suspends>:void =
        PressSubscription := StartButton.InteractedWithEvent.Subscribe(OnPressed)
        defer:
            PressSubscription.Cancel()
        Sleep(Inf)

    OnPressed(Presser:agent):void =
        Relay.Trigger(Presser)
        Counter.TransmitForAllCounted()
```

### 3. Several people activating during a trigger delay
- With a delay above 0 seconds, the delayed-trigger instigator setting decides how second and later people are handled while waiting. The "first" option keeps the first person, "last" keeps the last, and "wait" makes everyone who activated during the wait an instigator. Use "wait" for something that should affect everyone.

### 4. Different logic per round
- Enter a number in the Round field of the round settings device and `RoundBeginEvent` fires only in that round. Place one per round to split the logic.
- To split in Verse, read the round number ([PlayerJoinAndRoundLifecycle](PlayerJoinAndRoundLifecycle.md)).

## Anti-patterns
- Wiring a signal without an agent to a feature that needs "who".

## Related
- [ClassicDeviceBehaviorNotes](ClassicDeviceBehaviorNotes.md)
- [ClassicDeviceSettingsAndOverride](ClassicDeviceSettingsAndOverride.md)
