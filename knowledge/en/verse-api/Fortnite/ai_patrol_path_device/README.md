# ai_patrol_path_device

> Summary: Creates a patrol route for guards spawned by [guard_spawner_device](../guard_spawner_device/README.md).
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it to decide where guards patrol. One device is one route, and you can add up to 128 points (nodes) to it. In Verse, you decide which guard walks the route and react when a guard reaches a point.

To move your own NPCs or platforms from point to point, the [patrol route sample](../../../uefn/06_Samples/PatrolRoute.md) fits better.

## How to use it
This example assigns each spawned guard to the route, and switches it to another route when the next point becomes unreachable.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

patrol_control_device := class(creative_device):

    @editable
    Spawner:guard_spawner_device = guard_spawner_device{}

    @editable
    PatrolPath:ai_patrol_path_device = ai_patrol_path_device{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array:
            Spawner.SpawnedEvent.Subscribe(OnGuardSpawned)
            PatrolPath.NextNodeUnreachableEvent.Subscribe(OnBlocked)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnGuardSpawned(Guard:agent):void =
        PatrolPath.Assign(Guard)

    # Only the blocked guard takes the other route
    OnBlocked(Guard:agent):void =
        PatrolPath.GoToNextPatrolGroup(Guard)
```

Within a route, guards walk the nodes in order. *Patrolling Mode* decides what happens at the end, and the default is *Back and Forth*.

To have guards walk several routes in a row, give the devices the same *Patrol Path Group* number and set the order of the routes with *Patrol Path Ordering*.

The `agent` in these events is the walking guard, not a player. You can pass it straight to `Assign` or `GoToNextPatrolGroup`.

`GoToNextPatrolGroup` sends the guard to the route in the *Next Patrol Path Group* setting. It is *Group None* by default, so for this example, build the alternative route with another device, give it a group number, and enter that number here.

## Declaration
```verse
# Used to create patrolling behavior for guards spawned with the `guard_spawner_device`.
ai_patrol_path_device<public> := class<concrete><final>(creative_device_base):
    # Assign an AI to this patrol path.
    Assign<public>(Patroller:agent):void = external {}

    # Signaled when a guard reaches this device.
    NodeReachedEvent<public>:listenable(agent) = external {}

    # Signaled when a guard cannot reach the next `ai_patrol_path_device`.
    NextNodeUnreachableEvent<public>:listenable(agent) = external {}

    # Signaled when a guard starts moving on the patrol path.
    PatrolPathStartedEvent<public>:listenable(agent) = external {}

    # Signaled when a guard stops moving on the patrol path.
    PatrolPathStoppedEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Commands patroller to follow the *Next Patrol Path Group* instead of the default *Patrol Path Group*.
    GoToNextPatrolGroup<public>(Patroller:agent):void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `NodeReachedEvent` | `listenable(agent)` | Sends the guard that reached a node of this route. |
| `NextNodeUnreachableEvent` | `listenable(agent)` | Sends the guard that cannot reach the next point. |
| `PatrolPathStartedEvent` | `listenable(agent)` | Sends the guard that started moving on the path. |
| `PatrolPathStoppedEvent` | `listenable(agent)` | Sends the guard that stopped moving on the path. |

## Functions
| Function | Description |
| --- | --- |
| `Assign` | Assigns a guard to this path. |
| `Enable` | Enables this device. |
| `Disable` | Disables this device. |
| `GoToNextPatrolGroup` | Switches the guard to the *Next Patrol Path Group*. |
