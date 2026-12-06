# entitlement_quest_reward

> Summary: Grants an entitlement to each eligible participant.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/UnrealEngine.com/Progression`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Grants an entitlement to each eligible participant.
entitlement_quest_reward<native><public> := class(quest_reward):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Entitlement` | `Entitlement<native><public>:concrete_subtype(entitlement)` | The entitlement type to grant. |
| `Quantity` | `Quantity<native><public>:int = external {}` | Quantity per participant; `1` by default, not clamped or validated. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [OnGrant](OnGrant.md) | Skips memberships whose participant is not a player agent. |
