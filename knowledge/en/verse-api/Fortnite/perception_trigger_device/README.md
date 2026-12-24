# perception_trigger_device

> Summary: A trigger driven by line of sight. It reports separately when a player looks at the device and when the device can see a player.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it for things that happen without contact, such as a security camera or a statue that reacts to being watched. For stepping on a floor, use [trigger_device](../trigger_device/README.md); for being inside an area, [volume_device](../volume_device/README.md).

There are two directions, so decide which one you need first.

| What should happen | Event | Function for the current state |
| --- | --- | --- |
| A player is looking at the device | `AgentLooksAtDeviceEvent` | `IsLookingAtDevice[]` |
| The device can see a player | `DeviceSeesAgentEvent` | `IsPerceived[]` |

## How to use it
This statue opens a secret door when someone stares at it for 2 seconds. Looking away starts over.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

staring_statue_device := class(creative_device):

    @editable
    Statue:perception_trigger_device = perception_trigger_device{}

    # The wall that disappears
    @editable
    SecretDoor:barrier_device = barrier_device{}

    @editable
    StareSeconds:float = 2.0

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array{Statue.AgentLooksAtDeviceEvent.Subscribe(OnLooked)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnLooked(Agent:agent):void =
        spawn{CountStare(Agent)}

    CountStare(Agent:agent)<suspends>:void =
        race:
            WaitUntilLooksAway(Agent)
            block:
                Sleep(StareSeconds)
                SecretDoor.Disable()

    WaitUntilLooksAway(Agent:agent)<suspends>:void =
        loop:
            Other := Statue.AgentLooksAwayFromDeviceEvent.Await()
            if (Other = Agent):
                break
```

When someone starts looking, the `race` waits for "looked away" and "time passed" side by side. If they look away first, the branch that opens the door is stopped.

You could also wait 2 seconds and check `IsLookingAtDevice[]` once, but that would accept someone who looked away and back.

Each person gets their own `spawn`, so several people can stare at once and each has their own 2 seconds.

## Behavior and notes
- Trigger counts and delays are on the parent, [trigger_base_device](../trigger_base_device/README.md).
- The digest comments on the four functions that check the current state are wrong. They mention "the class defined by this device" and "registered to this checkpoint", but neither classes nor checkpoints are involved. The function table below describes what they do.

## Declaration
```verse
# Specialized `trigger_base_device` that will fire output events based on line of sight between `agent`s and the device.
perception_trigger_device<public> := class<concrete><final>(trigger_base_device):
    # Signaled when an `agent` has direct line of sight to this device.
    # Sends the `agent` that has seen this device.
    AgentLooksAtDeviceEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` has lost direct line of sight to this device.
    # Sends the `agent` that has lost sight of this device.
    AgentLooksAwayFromDeviceEvent<public>:listenable(agent) = external {}

    # Signaled when this device has direct line of sight to an `agent`.
    # Sends the `agent` seen by this device.
    DeviceSeesAgentEvent<public>:listenable(agent) = external {}

    # Signaled when this device loses direct line of sight to an `agent`.
    # Sends the `agent` this device has lost sight of.
    DeviceLosesSightOfAgentEvent<public>:listenable(agent) = external {}

    # Returns an array of agents that are currently of the class defined by this device.
    GetPerceivedAgents<public>()<reads>:[]agent = external {}

    # Succeeds when `Agent` is registered to this checkpoint.
    IsPerceived<public>(Agent:agent)<transacts><decides>:void = external {}

    # Returns an array of agents that are currently of the class defined by this device.
    GetLookingAtDeviceAgents<public>()<reads>:[]agent = external {}

    # Succeeds when `Agent` is registered to this checkpoint.
    IsLookingAtDevice<public>(Agent:agent)<transacts><decides>:void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `AgentLooksAtDeviceEvent` | `listenable(agent)` | Sends the `agent` who can now see this device. |
| `AgentLooksAwayFromDeviceEvent` | `listenable(agent)` | Sends the `agent` who lost sight of this device. |
| `DeviceSeesAgentEvent` | `listenable(agent)` | Sends the `agent` this device can now see. |
| `DeviceLosesSightOfAgentEvent` | `listenable(agent)` | Sends the `agent` this device lost sight of. |

## Functions
| Function | Description |
| --- | --- |
| `GetPerceivedAgents` | Returns the agents this device currently perceives. |
| `IsPerceived` | Succeeds if the device currently perceives the person. |
| `GetLookingAtDeviceAgents` | Returns the agents currently looking at this device. |
| `IsLookingAtDevice` | Succeeds if the person is currently looking at this device. |
