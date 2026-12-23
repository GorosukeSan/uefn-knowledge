# entitlement_offer

> Summary: An `entitlement_offer` allows an individual `entitlement` to be purchased.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/Marketplace`

## Declaration
```verse
# An `entitlement_offer` allows an individual `entitlement` to be purchased.
entitlement_offer<native><public> := class<castable>(offer):
    @available {MinUploadedAtFNVersion := 3800}
    @editable
    EntitlementType<native><public>:concrete_subtype(entitlement)
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `EntitlementType` `@editable` | `EntitlementType<native><public>:concrete_subtype(entitlement)` |  |
