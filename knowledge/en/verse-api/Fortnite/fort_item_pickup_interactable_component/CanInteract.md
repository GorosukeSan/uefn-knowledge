# fort_item_pickup_interactable_component.CanInteract

> Summary: fort_item_pickup_interactable_component.CanInteract
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Itemization`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
CanInteract<native><override>(Agent:agent)<decides><reads>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Overriding base functions
