# entitlement_change

> Summary: Entitlements that have changed in quantity. This will also include entitlement changes triggered by moderation, refunds and other commerce operations.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/UnrealEngine.com/Marketplace`

## Declaration
```verse
# Entitlements that have changed in quantity.
# This will also include entitlement changes triggered by moderation, refunds and other commerce operations.
entitlement_change<native><public>(t:type) := class<internal>:
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Entitlement` | `Entitlement<native><public>:t` | Entitlement that has changed in quantity. |
| `Quantity` | `Quantity<native><public>:int` | Total quantity of the entitlement now owned. |
| `Change` | `Change<native><public>:int` | Change to the original quantity of entitlement. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Marketplace_entitlement_change_Variance](Marketplace_entitlement_change_Variance.md) |  |

## Notes
- Cannot be used directly from user code because of `<epic_internal>`.
