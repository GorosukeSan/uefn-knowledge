# Marketplace.ConsumeEntitlement

> Summary: DEPRECATED - Use `ConsumeEntitlement` from the /UnrealEngine.com/Marketplace module instead.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Marketplace`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3800}
@deprecated {Message := "Use `ConsumeEntitlement` from the /UnrealEngine.com/Marketplace module instead."}
# DEPRECATED - Use `ConsumeEntitlement` from the /UnrealEngine.com/Marketplace module instead.
(/Fortnite.com/Marketplace:)ConsumeEntitlement<public>(Player:player, entitlement_type:concrete_subtype((/Fortnite.com/Marketplace:)entitlement), ?Count:int = external {})<suspends>:logic = external {}
```

## Properties (from the declaration)
- Async (call it in a `<suspends>` context or with `spawn`)
- `@available {MinUploadedAtFNVersion := 3800}` (usable in projects uploaded with v38.00 or later)
- `@deprecated {Message := "Use `ConsumeEntitlement` from the /UnrealEngine.com/Marketplace module instead."}`: deprecated

## Notes
- Deprecated: use the one with the same name in the `/UnrealEngine.com/Marketplace` module.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Marketplace }
using { /UnrealEngine.com/Temporary/Diagnostics }

consumeentitlement_example := class(creative_device):
    # The entitlement type to consume (a <concrete> class derived from entitlement) is passed in by the caller.
    Consume(Player:player, ItemType:concrete_subtype(entitlement))<suspends>:void =
        Consumed := ConsumeEntitlement(Player, ItemType, ?Count := 1)
        if (Consumed?):
            Print("Consumed 1 entitlement")
        else:
            Print("Could not consume")
```
