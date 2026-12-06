# entitlement_offer

> Summary: An `entitlement_offer` allows an individual `entitlement` to be purchased.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/UnrealEngine.com/Marketplace`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# An `entitlement_offer` allows an individual `entitlement` to be purchased.
entitlement_offer<native><public> := class<castable>(offer):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `EntitlementType` `@editable` | `EntitlementType<native><public>:concrete_subtype(entitlement)` |  |
