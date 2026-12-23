# bundle_offer

> Summary: A `bundle_offer` allows you to bundle multiple other `offer`s into a single purchasable `offer`.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/Marketplace`

## Declaration
```verse
# A `bundle_offer` allows you to bundle multiple other `offer`s into a single purchasable `offer`.
bundle_offer<native><public> := class<castable>(offer):
    Offers<native><public>:[]tuple(offer, int) = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Offers` | `Offers<native><public>:[]tuple(offer, int) = external {}` |  |
