# signal_remote_manager_device

> Summary: Receives the buttons of the *Signal Remote* item.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it when only a player holding an item should be able to open a distant door or set off a trap. Because it is an item, players can also pick it up or fight over it. For a key that works regardless of items, use [input_trigger_device](../input_trigger_device/README.md).

## How to use it
There are two signals. *Primary* arrives at `PrimarySignalEvent` and *Secondary* at `SecondarySignalEvent`. In this example the first opens and closes a gate and the second sets off a trap.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

remote_gate_device := class(creative_device):

    @editable
    RemoteManager:signal_remote_manager_device = signal_remote_manager_device{}

    @editable
    Gate:barrier_device = barrier_device{}

    @editable
    Trap:explosive_device = explosive_device{}

    var IsGateClosed:logic = true
    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        # Matches the gate to the initial value of the variable
        Gate.Enable()
        set Subscriptions = array:
            RemoteManager.PrimarySignalEvent.Subscribe(OnPrimary)
            RemoteManager.SecondarySignalEvent.Subscribe(OnSecondary)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnPrimary(Agent:agent):void =
        if (IsGateClosed?):
            Gate.Disable()
            set IsGateClosed = false
        else:
            Gate.Enable()
            set IsGateClosed = true

    OnSecondary(Agent:agent):void =
        Trap.Explode(Agent)
```

Both events send only the player who used the remote. The example passes that player to `Explode`, so the explosive knows who set it off. To use the trap again after it has exploded, restore it with `Trap.Reset()`.

Remotes come in several rarities, so hand out the one that matches "Signal Remote Tier" on the device (Uncommon by default). If nothing happens, check that the item you hand out matches this setting. After each use there is also a cooldown, 3 seconds by default (*Cooldown Time*).

## Declaration
```verse
# Used to trigger a custom response to a *Primary* or *Secondary* signal, sent by a *Signal Remote* item.
signal_remote_manager_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when a player has triggered the *Primary* signal using a *Signal Remote* item.
    # Sends the `agent` that triggered the signal.
    PrimarySignalEvent<public>:listenable(agent) = external {}

    # Signaled when a player has triggered the *Secondary* signal using a *Signal Remote* item.
    # Sends the `agent` that triggered the signal.
    SecondarySignalEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `PrimarySignalEvent` | `listenable(agent)` | Arrives when the *Primary* signal is sent. Sends the player. |
| `SecondarySignalEvent` | `listenable(agent)` | Arrives when the *Secondary* signal is sent. Sends the player. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables the device. |
| `Disable` | Disables the device. |

## Related
- [input_trigger_device, which receives key input](../input_trigger_device/README.md)
