# prop_mover_device

> Summary: Moves a placed prop in a straight line over a set distance, and tells you when it hits a player or another object.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it for lifts, walls that push out and obstacles that close in, when the prop should also react to what it hits. Pushing players aside, stopping or turning back on contact can be chosen in the Details panel (section 4 of [Prop motion](../../../uefn/03_UI_Presentation/PropMotionPresentation.md)).

To shape the motion yourself or follow a curved path, `MoveTo` on a `creative_prop` or the Scene Graph [moving platform](../../../uefn/06_Samples/MovingPlatform.md) is a better fit.

## How to use it
Pulling a lever makes a wall close in. When it hits a player, the wall goes back to its start and a trigger fires for that player.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

closing_wall_device := class(creative_device):

    @editable
    Lever:button_device = button_device{}

    # Connect this to the wall prop
    @editable
    WallMover:prop_mover_device = prop_mover_device{}

    @editable
    HitTrigger:trigger_device = trigger_device{}

    # Distance (m) and speed (m/s)
    @editable
    DistanceMeters:float = 12.0

    @editable
    SpeedMetersPerSecond:float = 2.0

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        WallMover.SetTargetDistance(DistanceMeters)
        WallMover.SetTargetSpeed(SpeedMetersPerSecond)
        set Subscriptions = array:
            Lever.InteractedWithEvent.Subscribe(OnLeverPulled)
            WallMover.AgentHitEvent.Subscribe(OnAgentHit)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnLeverPulled(Agent:agent):void =
        WallMover.Begin()

    # Agent is the player hit by the wall
    OnAgentHit(Agent:agent):void =
        WallMover.End()
        WallMover.Reset()
        HitTrigger.Trigger(Agent)
```

*Should Move From Start* in the Details panel is on by default. Turn it off, or the wall starts moving before anyone pulls the lever. *Player Damage On Collision* is also 10 by default, so set it to 0 if the trigger is what deals the damage.

If the wall hits nobody, it stays where it stopped, 12 m away. To bring it back when it reaches the end too, set *Path Complete Action* to *Reset*.

`SetTargetDistance` is in meters and `SetTargetSpeed` in meters per second. As placed, they were 20 m and 5 m per second (v44.00). Verse positions are in centimeters, so divide by 100 when you pass a calculated distance.

`Begin` starts the movement, `End` stops it and `Reset` returns the prop to its original position. `Reverse` flips the direction. `Advance` ignores the previous movement and moves forward with the device's settings.

### Arrived or stopped?
`FinishedEvent` is sent when the prop reaches its destination, while `EndedEvent` is sent when the movement ends. To open a door after a lift arrives, use `FinishedEvent`.

### Telling what was hit
`AgentHitEvent` sends the agent that was hit. Creatures, animals and NPCs send `AIHitEvent`, and other props send `PropHitEvent`; these two do not say what was hit.

## Behavior and notes
- If `BeganEvent` never arrives, check that a prop is connected. On a device with no prop, `Begin` and `End` raised no error and sent neither `BeganEvent` nor `EndedEvent` (v44.00).
- Distance and speed have a lower bound: negative values became 0.25 for both (v44.00). To move the other way, use `Reverse`, not a negative distance.
- `EnabledEvent` and `DisabledEvent` are sent only when the state changes. Calling `Enable` on an enabled device sends nothing (v44.00).

## Declaration
```verse
# Used to move around a building or prop, and customize responses to various collision event types.
prop_mover_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when this device is enabled.
    EnabledEvent<public>:listenable(tuple()) = external {}

    # Signaled when this device is disabled.
    DisabledEvent<public>:listenable(tuple()) = external {}

    # Signaled when the prop movement begins.
    BeganEvent<public>:listenable(tuple()) = external {}

    # Signaled when the prop movement ends.
    EndedEvent<public>:listenable(tuple()) = external {}

    # Signaled when the prop reaches its destination.
    FinishedEvent<public>:listenable(tuple()) = external {}

    # Signaled when the prop changes its direction.
    MovementModeChangedEvent<public>:listenable(tuple()) = external {}

    # Signaled when the prop hits an `agent`.
    # Sends the `agent` hit by the prop.
    AgentHitEvent<public>:listenable(agent) = external {}

    # Signaled when the prop hits a creature, animal, or NPC.
    AIHitEvent<public>:listenable(tuple()) = external {}

    # Signaled when the prop hits another prop.
    PropHitEvent<public>:listenable(tuple()) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Moves the prop to its original position.
    (/Fortnite.com/Devices/prop_mover_device:)Reset<public>():void = external {}

    # Begins the prop moving.
    Begin<public>():void = external {}

    # Ends the prop moving.
    End<public>():void = external {}

    # Moves the prop forward based on this device's default configuration, ignoring the prop's previous movement.
    Advance<public>():void = external {}

    # Reverses the prop's moving direction.
    Reverse<public>():void = external {}

    # Sets the total distance (in meters) that the prop will move.
    SetTargetDistance<public>(InDistance:float):void = external {}

    # Returns the total distance (in meters) that the prop will move.
    GetTargetDistance<public>()<transacts>:float = external {}

    # Sets the speed (in meters per second) at which the prop will move to its destination.
    SetTargetSpeed<public>(Speed:float):void = external {}

    # Returns the speed (in meters per second) at which the prop mover will move the prop to its destination.
    GetTargetSpeed<public>()<transacts>:float = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `EnabledEvent` | `listenable(tuple())` | Signaled when this device is enabled. |
| `DisabledEvent` | `listenable(tuple())` | Signaled when this device is disabled. |
| `BeganEvent` | `listenable(tuple())` | Signaled when the prop movement begins. |
| `EndedEvent` | `listenable(tuple())` | Signaled when the prop movement ends. |
| `FinishedEvent` | `listenable(tuple())` | Signaled when the prop reaches its destination. |
| `MovementModeChangedEvent` | `listenable(tuple())` | Signaled when the prop changes its direction. `Advance` also sent it (v44.00). |
| `AgentHitEvent` | `listenable(agent)` | Signaled when the prop hits an `agent`. Sends the `agent` hit by the prop. |
| `AIHitEvent` | `listenable(tuple())` | Signaled when the prop hits a creature, animal, or NPC. |
| `PropHitEvent` | `listenable(tuple())` | Signaled when the prop hits another prop. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables this device. |
| `Disable` | Disables this device. |
| `Reset` | Moves the prop to its original position. |
| `Begin` | Begins the prop moving. |
| `End` | Ends the prop moving. |
| `Advance` | Moves the prop forward based on this device's default configuration, ignoring the prop's previous movement. |
| `Reverse` | Reverses the prop's moving direction. |
| `SetTargetDistance` | Sets the total distance (in meters) that the prop will move. |
| `GetTargetDistance` | Returns the total distance (in meters) that the prop will move. |
| `SetTargetSpeed` | Sets the speed (in meters per second) at which the prop will move to its destination. |
| `GetTargetSpeed` | Returns the speed (in meters per second) at which the prop will move to its destination. |

## Related
- [Prop motion](../../../uefn/03_UI_Presentation/PropMotionPresentation.md)
- [Moving platform](../../../uefn/06_Samples/MovingPlatform.md)
