# Marketplace.ConsumeEntitlement

> Summary: DEPRECATED - Use `ConsumeEntitlement` from the /UnrealEngine.com/Marketplace module instead.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Marketplace`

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
    # 消費する権利の型（entitlement を継承した <concrete> のクラス）は呼び出し側から受け取る。
    Consume(Player:player, ItemType:concrete_subtype(entitlement))<suspends>:void =
        Consumed := ConsumeEntitlement(Player, ItemType, ?Count := 1)
        if (Consumed?):
            Print("権利を 1 個消費した")
        else:
            Print("消費できなかった")
```
