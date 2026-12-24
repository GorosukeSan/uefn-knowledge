# fishing_zone_device

> Summary: Creates a place to fish, and tells Verse who caught something.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it for fishing contests or games where fish are a resource. The catch can be the same as in Battle Royale or items you register in the device. It does not provide fishing rods, so hand them out, for example with [item_granter_device](../item_granter_device/README.md).

## How to use it
A button starts this 2-minute contest, and the person with the most catches wins a prize.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

fishing_contest_device := class(creative_device):

    @editable
    StartButton:button_device = button_device{}

    @editable
    FishingZone:fishing_zone_device = fishing_zone_device{}

    @editable
    PrizeGranter:item_granter_device = item_granter_device{}

    @editable
    ContestSeconds:float = 120.0

    var CatchCounts:[agent]int = map{}
    var MaybeLeader:?agent = false
    var LeaderCount:int = 0

    OnBegin<override>()<suspends>:void =
        loop:
            StartButton.InteractedWithEvent.Await()
            set CatchCounts = map{}
            set MaybeLeader = false
            set LeaderCount = 0
            race:
                CountCatches()
                Sleep(ContestSeconds)
            if (Winner := MaybeLeader?):
                PrizeGranter.GrantItem(Winner)

    CountCatches()<suspends>:void =
        loop:
            Agent := FishingZone.CaughtEvent.Await()
            Count := (CatchCounts[Agent] or 0) + 1
            if (set CatchCounts[Agent] = Count) {}
            if (Count > LeaderCount):
                set LeaderCount = Count
                set MaybeLeader = option{Agent}
```

The `race` runs the counting next to the time limit. When time is up, the counting stops too, so later catches do not count. In a tie, the first person to reach that number wins.

### A spot that runs out
By default the spot can be used forever and catches are not removed. For first come, first served until nothing is left, set *Pool Type* to *Device Inventory* and turn on *Remove Caught Items*.

- `EmptyEvent` sends the person who caught the last item.
- `Restock` returns the removed items to the device. It works only when *Pool Type* is *Device Inventory*.
- `Reset` restores the number of uses, not the items. Use it when you limit the uses (*Usage Type*).

## Declaration
```verse
# Used to add fishing mechanics to experiences, such as:
# * Fishing competitions between players.
# * Collecting fish as a resource.
# * Fishing minigames with their own rewards.
fishing_zone_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when an `agent` catches a fish.
    # Sends the `agent` that caught the fish.
    CaughtEvent<public>:listenable(agent) = external {}

    # Signaled when all items have been caught and removed.
    # Sends the `agent` that caught the last fish.
    EmptyEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Resets the number of available uses for this device back to *Uses Allowed*.
    (/Fortnite.com/Devices/fishing_zone_device:)Reset<public>():void = external {}

    # Returns all caught and removed items to the inventory. This only works when *Pool Type* is set to *Device Inventory*.
    Restock<public>():void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `CaughtEvent` | `listenable(agent)` | Sends the person who caught something. |
| `EmptyEvent` | `listenable(agent)` | Sends the person who caught the last item when nothing is left. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables the device. |
| `Disable` | Disables the device. |
| `Reset` | Restores the number of uses. |
| `Restock` | Returns caught items to the device. Only when *Pool Type* is *Device Inventory*. |
