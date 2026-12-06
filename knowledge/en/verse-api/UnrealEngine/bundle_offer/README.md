# bundle_offer

> Summary: A `bundle_offer` allows you to bundle multiple other `offer`s into a single purchasable `offer`.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/UnrealEngine.com/Marketplace`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# A `bundle_offer` allows you to bundle multiple other `offer`s into a single purchasable `offer`.
bundle_offer<native><public> := class<castable>(offer):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Offers` | `Offers<native><public>:[]tuple(offer, int) = external {}` |  |
