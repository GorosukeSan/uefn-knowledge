# channel_device

> Summary: A relay that passes every signal it receives on to the devices connected to it.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
It is handy for joining Verse code to event bindings made in the editor. Let the code only send the signal and connect the reactions in the editor, and whoever builds the effects can add more without touching the code.

If the signal stays inside Verse, an `event` is simpler and needs no device.

## How to use it
This example sends one signal when all three switches have been pressed. Connect the reactions, such as opening a door or playing a sound, to the channel device in the editor.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

all_switches_device := class(creative_device):

    @editable
    Switches:[]button_device = array{}

    # Connect doors and sounds to this in the editor
    @editable
    SolvedChannel:channel_device = channel_device{}

    var PressedCount:int = 0

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        for (Switch : Switches):
            # Never count the same switch twice
            Switch.SetMaxTriggerCount(1)
            set Subscriptions += array{Switch.InteractedWithEvent.Subscribe(OnPressed)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnPressed(Agent:agent):void =
        set PressedCount += 1
        if (PressedCount = Switches.Length):
            SolvedChannel.Transmit(option{Agent})
```

`Transmit` takes a `?agent`. Pass `option{Agent}` when a person caused it, or `false` when nobody did. If a connected device does something for the person who activated it, such as granting an item, it needs that person.

Channels can also reach each other without a binding. Enter the same name in *Broadcast Global Event Name* on the sender and *Listen for Global Event Name* on the receiver.

For the other direction, wait for `ReceivedTransmitEvent` to receive signals from devices connected in the editor.

## Declaration
```verse
# Sends an Event for every signal it receives. A simple relay to connect multiple devices together.
# It can also broadcast an event to the playspace and listen for any other channel devices broadcasting
# to the playspace.
channel_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when either `Transmit` is called.
    ReceivedTransmitEvent<public>:listenable(?agent) = external {}

    # Calls `ReceivedTransmitEvent`, optionally with `Agent` as the instigator.
    Transmit<public>(Agent:?agent):void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `ReceivedTransmitEvent` | `listenable(?agent)` | Arrives when it receives a signal. Sends the person who caused it, if any. |

## Functions
| Function | Description |
| --- | --- |
| `Transmit` | Sends a signal. Pass `false` when nobody caused it. |
