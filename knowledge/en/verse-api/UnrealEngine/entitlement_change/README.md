# entitlement_change

> Summary: One change in how many of an entitlement a player owns. It holds the total now and the difference.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Marketplace`

## When to use it
[GetEntitlementsChangedEvent](../Marketplace/README.md) passes an array of this type. You never create one; you only read it.

It arrives not only for purchases but also when the number **goes down** through a refund or moderation. If you only write the code that adds the effect, the effect stays after a refund.

## How to use it
This example lets only players who own the extra stage pass through a barrier.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /UnrealEngine.com/Marketplace }
using { /Verse.org/Simulation }

# Derive the extra stage product from this class with <concrete>
extra_stage_entitlement<public> := class<abstract>(entitlement){}

stage_gate_device := class(creative_device):

    @editable
    Gate:barrier_device = barrier_device{}

    OnBegin<override>()<suspends>:void =
        GetPlayspace().PlayerAddedEvent().Subscribe(OnPlayerAdded)
        for (Player : GetPlayspace().GetPlayers()):
            OnPlayerAdded(Player)

    OnPlayerAdded(Player:player):void =
        spawn{WatchOwnership(Player)}

    WatchOwnership(Player:player)<suspends>:void =
        race:
            WaitForLeave(Player)
            # Start waiting first, so a change during the check is not missed
            sync:
                WatchChanges(Player)
                CheckOwned(Player)
        # Forget players who leave. They are checked again when they come back
        Gate.RemoveFromIgnoreList(Player)

    WaitForLeave(Player:player)<suspends>:void =
        loop:
            Leaver := GetPlayspace().PlayerRemovedEvent().Await()
            if (Leaver = Player):
                break

    WatchChanges(Player:player)<suspends>:void =
        loop:
            Result := GetEntitlementsChangedEvent(Player, extra_stage_entitlement).Await()
            for (Changed : Result(1)):
                Refresh(Player, Changed.Quantity)

    # The event does not report what the player already owns, so check it
    CheckOwned(Player:player)<suspends>:void =
        Owned := GetPurchasedEntitlements(Player, extra_stage_entitlement)
        if (Owned[0](1) > 0):
            Gate.AddToIgnoreList(Player)

    Refresh(Player:player, Quantity:int):void =
        if (Quantity > 0):
            Gate.AddToIgnoreList(Player)
        else:
            Gate.RemoveFromIgnoreList(Player)
```

`Quantity` is the value to decide on. `Change` is a difference such as "3 more", and a count you keep by adding it up goes wrong as soon as you miss one event. Read `Change` for a text such as "You got 3".

The example assumes a single product derived from `extra_stage_entitlement`. With two or more, each product arrives as its own change. When one of them reaches 0, check whether the player still owns another.

## Declaration
```verse
# Entitlements that have changed in quantity.
# This will also include entitlement changes triggered by moderation, refunds and other commerce operations.
entitlement_change<native><public>(t:type) := class<internal>:
    (/UnrealEngine.com/Marketplace/entitlement_change:)Marketplace_entitlement_change_Variance<private>():tuple(t) = external {}

    # Entitlement that has changed in quantity.
    Entitlement<native><public>:t

    # Total quantity of the entitlement now owned.
    Quantity<native><public>:int

    # Change to the original quantity of entitlement.
    Change<native><public>:int
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Entitlement` | `t` | The entitlement whose number changed. `t` is the type you passed to the event. |
| `Quantity` | `int` | The total owned now. |
| `Change` | `int` | The difference from before the change. |

## Related
- [Marketplace (from product to sale)](../Marketplace/README.md)
- [Selling inside your island](../../../uefn/04_Gameplay_Platform/EntitlementsAndOffers.md)
