# entitlement

> Summary: An entitlement that is tracked by the commerce system.  * A player may only have one `entitlement` if the entitlement is not consumable. * A player may have `MaxCount` of a consumable entitlement. * Your derived type must be <concrete> to be used by the purchase system. * If the entitlement you are selling gives players a meaningful advantage in your island, you must set ConsequentialToGameplay to true.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/UnrealEngine.com/Marketplace`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# An entitlement that is tracked by the commerce system.
# 
# * A player may only have one `entitlement` if the entitlement is not consumable.
# * A player may have `MaxCount` of a consumable entitlement.
# * Your derived type must be <concrete> to be used by the purchase system.
# * If the entitlement you are selling gives players a meaningful advantage in your island, you must set ConsequentialToGameplay to true.
entitlement<native><public> := class<castable>(has_icon, has_description):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `MaxCount` | `MaxCount<native><public>:int = external {}` |  |
| `Consumable` | `Consumable<native><public>:logic = external {}` |  |
| `PaidRandomItem` | `PaidRandomItem<native><public>:logic = external {}` |  |
| `PaidArea` | `PaidArea<native><public>:logic = external {}` |  |
| `ConsequentialToGameplay` | `ConsequentialToGameplay<native><public>:logic = external {}` |  |
