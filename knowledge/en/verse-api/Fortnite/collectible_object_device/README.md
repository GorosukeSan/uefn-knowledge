# collectible_object_device

> Summary: Places an item such as a coin or gem that players collect by touching it, and tells you who collected it.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it for games that progress by collecting. What happens on collection, such as scoring or opening a door, is bound in the editor or written in Verse. For weapons or ammo that go into the inventory, use [item_spawner_device](../item_spawner_device/README.md).

To build the look and motion yourself, see the Scene Graph [coin sample](../../../uefn/06_Samples/CoinPickup.md).

## How to use it
`CollectedEvent` sends the player who collected the item. This example gives points for each coin and brings all coins back at a fixed interval. The code gives the points, so set *Score* on the device (1 by default) to 0. Otherwise each coin scores twice.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

coin_field_device := class(creative_device):

    @editable
    Coins:[]collectible_object_device = array{}

    @editable
    ScoreManager:score_manager_device = score_manager_device{}

    @editable
    RespawnSeconds:float = 30.0

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = for (Coin : Coins):
            Coin.CollectedEvent.Subscribe(OnCollected)
        loop:
            Sleep(RespawnSeconds)
            for (Coin : Coins):
                Coin.RespawnForAll()

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnCollected(Agent:agent):void =
        ScoreManager.Activate(Agent)
```

Every coin does the same thing, so one function is subscribed to all of them. The event sends only the player, so to give each coin its own points, create one object per coin that holds the points and subscribe its function.

`RespawnForAll` brings the item back for everyone and `Respawn(Agent)` for one player. Use the latter to let a single player retry a course where everyone collects separately. Whether everyone collects separately or a collected item disappears for all is set by *Consume If Collected By* in the editor. The default is *Self*, which is per player.

`Hide` and `Show` change visibility. To make a collected item available again, use `Respawn` or `RespawnForAll`, not `Show`.

## Declaration
```verse
# Used to place a collectible item into the world.
collectible_object_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when the collectible item is collected.
    # Sends the `agent` that collected the item.
    CollectedEvent<public>:listenable(agent) = external {}

    # Makes the collectible visible.
    Show<public>():void = external {}

    # Makes the collectible invisible.
    Hide<public>():void = external {}

    # Immediately respawns the object for the instigating agent.
    # This will be affected by the option *Consume If Collected By*.
    (/Fortnite.com/Devices/collectible_object_device:)Respawn<public>(Agent:agent):void = external {}

    # Immediately respawns the object for all agents.
    RespawnForAll<public>():void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `CollectedEvent` | `listenable(agent)` | Arrives when the item is collected. Sends the player who collected it. |

## Functions
| Function | Description |
| --- | --- |
| `Show` | Makes the item visible. |
| `Hide` | Makes the item invisible. |
| `Respawn` | Respawns the item immediately for one player. |
| `RespawnForAll` | Respawns the item immediately for everyone. |

## Related
- [Coins that respawn after a while](../../../uefn/06_Samples/CoinPickup.md)
