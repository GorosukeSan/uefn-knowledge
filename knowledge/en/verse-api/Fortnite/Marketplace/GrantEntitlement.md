# Marketplace.GrantEntitlement

> Summary: DEPRECATED - Use `GrantEntitlement` from the /UnrealEngine.com/Marketplace module instead.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Marketplace`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3800}
@deprecated {Message := "Use `GrantEntitlement` from the /UnrealEngine.com/Marketplace module instead."}
# DEPRECATED - Use `GrantEntitlement` from the /UnrealEngine.com/Marketplace module instead.
(/Fortnite.com/Marketplace:)GrantEntitlement<public>(Player:player, entitlement_type:concrete_subtype((/Fortnite.com/Marketplace:)entitlement), ?Count:int = external {})<suspends>:logic = external {}
```

## Properties (from the declaration)
- Async (call it in a `<suspends>` context or with `spawn`)
- `@available {MinUploadedAtFNVersion := 3800}` (usable in projects uploaded with v38.00 or later)
- `@deprecated {Message := "Use `GrantEntitlement` from the /UnrealEngine.com/Marketplace module instead."}`: deprecated

## Notes
- Deprecated: use the one with the same name in the `/UnrealEngine.com/Marketplace` module.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Marketplace }
using { /UnrealEngine.com/Temporary/Diagnostics }

grantentitlement_example := class(creative_device):
    # The entitlement type to grant (a <concrete> class derived from entitlement) is passed in by the caller.
    Grant(Player:player, ItemType:concrete_subtype(entitlement))<suspends>:void =
        Granted := GrantEntitlement(Player, ItemType, ?Count := 3)
        if (Granted?):
            Print("Granted 3 entitlements")
        else:
            Print("Could not grant")
```
