# Marketplace.GetPurchasedEntitlements

> Summary: Get all available `entitlement`s for `Player`, along with the number of those `entitlement`s. This includes finding `entitlement`s of derived types. Calling GetPurchasedEntitlements(Player, entitlement) will suspend forever.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Marketplace`

## Declaration
```verse
# Get all available `entitlement`s for `Player`, along with the number of those `entitlement`s.
# This includes finding `entitlement`s of derived types.
# Calling GetPurchasedEntitlements(Player, entitlement) will suspend forever.
GetPurchasedEntitlements<native><public>(Player:player, entitlement_type:subtype(entitlement))<suspends>:[]tuple(entitlement_type, int)
```

## Properties (from the declaration)
- Async (call it in a `<suspends>` context or with `spawn`)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetPurchasedEntitlements(P, entitlement) for a player (wait up to 1 second)` → `count=0`

## Example
```verse
using { /UnrealEngine.com/Marketplace }
using { /Verse.org/Simulation }

ShowOwned(Player:player, Kind:subtype(entitlement))<suspends>:void =
    Owned := GetPurchasedEntitlements(Player, Kind)
    for (Pair : Owned):
        Print("count: {Pair(1)}")
```
