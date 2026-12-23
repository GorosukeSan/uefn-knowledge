# Marketplace.GrantEntitlement

> Summary: Grant an entitlement directly to `Player`. This function does not gate granting entitlements based on EntitlementDisclosures. Entitlements are always granted assuming they match the MaxCount requirement.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/Marketplace`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3800}
# Grant an entitlement directly to `Player`.
# This function does not gate granting entitlements based on EntitlementDisclosures.
# Entitlements are always granted assuming they match the MaxCount requirement.
GrantEntitlement<native><public>(Player:player, entitlement_type:concrete_subtype(entitlement), ?Count:int = external {})<suspends>:logic
```

## Properties (from the declaration)
- Async (call it in a `<suspends>` context or with `spawn`)
- `@available {MinUploadedAtFNVersion := 3800}` (usable in projects uploaded with v38.00 or later)

## Example
```verse
using { /UnrealEngine.com/Marketplace }
using { /Verse.org/Simulation }

Reward(Player:player, Kind:concrete_subtype(entitlement))<suspends>:void =
    Granted := GrantEntitlement(Player, Kind)
    if (Granted?):
        Print("granted")
    else:
        Print("grant failed")
```
