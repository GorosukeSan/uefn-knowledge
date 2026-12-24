# firefly_spawner_device

> Summary: Spawns fireflies that players can collect, and tells Verse who collected them.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it for collectibles in a forest or a reward that only appears at night. To collect ordinary items such as coins, [item_spawner_device](../item_spawner_device/README.md) fits better.

## How to use it
Catching fireflies 5 times in total, anywhere on the map, earns a lantern in this example.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

firefly_collection_device := class(creative_device):

    @editable
    FireflySpawners:[]firefly_spawner_device = array{}

    @editable
    LanternGranter:item_granter_device = item_granter_device{}

    @editable
    GoalCount:int = 5

    var CollectedCounts:[agent]int = map{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = for (Spawner : FireflySpawners):
            Spawner.OnFirefliesCollected.Subscribe(OnCollected)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnCollected(Agent:agent):void =
        Count := (CollectedCounts[Agent] or 0) + 1
        if (set CollectedCounts[Agent] = Count) {}
        if (Count = GoalCount):
            LanternGranter.GrantItem(Agent)
```

It does not matter where they were caught, so one function receives every device.

### Bringing them back at night
`Respawn` removes the current fireflies and spawns new ones. If you limit the number of spawns (*Total Spawn Limit*), `ResetRespawnCount` starts the count again.

## Declaration
```verse
# Used to spawn fireflies that can be collected by `agent`s.
firefly_spawner_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when a firefly is collected.
    # Sends the `agent` collected the firefly.
    OnFirefliesCollected<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Spawns new fireflies. The previous fireflies will be destroyed before a new fireflies spawn.
    (/Fortnite.com/Devices/firefly_spawner_device:)Respawn<public>():void = external {}

    # Resets respawn count.
    ResetRespawnCount<public>():void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `OnFirefliesCollected` | `listenable(agent)` | Sends the person who collected the fireflies. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables the device. |
| `Disable` | Disables the device. |
| `Respawn` | Removes the current fireflies and spawns new ones. |
| `ResetRespawnCount` | Resets the number of spawns counted so far. |
