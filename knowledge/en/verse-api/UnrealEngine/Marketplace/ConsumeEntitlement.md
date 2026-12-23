# Marketplace.ConsumeEntitlement

> Summary: Consumes a consumable `entitlement`. Fails if: * The `entitlement` is not consumable. * The `Player` does not own requested `Count` of `entitlement`.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/Marketplace`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3800}
# Consumes a consumable `entitlement`.
# Fails if:
# * The `entitlement` is not consumable.
# * The `Player` does not own requested `Count` of `entitlement`.
ConsumeEntitlement<native><public>(Player:player, entitlement_type:concrete_subtype(entitlement), ?Count:int = external {})<suspends>:logic
```

## Properties (from the declaration)
- Async (call it in a `<suspends>` context or with `spawn`)
- `@available {MinUploadedAtFNVersion := 3800}` (usable in projects uploaded with v38.00 or later)

## Example
```verse
using { /UnrealEngine.com/Marketplace }
using { /Verse.org/Simulation }

Spend(Player:player, Kind:concrete_subtype(entitlement))<suspends>:void =
    # 所持している権利を 1 個消費する
    Consumed := ConsumeEntitlement(Player, Kind, ?Count := 1)
    if (Consumed?):
        Print("consumed")
    else:
        Print("nothing to consume")
```
