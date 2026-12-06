# offer_interactable_component

> Summary: offer_interactable_component
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/UnrealEngine.com/Marketplace`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
offer_interactable_component<native><public> := class(interactable_component):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Offer` `@editable` | `var Offer<public>:offer` |  |
| `SucceededEventHandle` | `var SucceededEventHandle<public>:?cancelable = external {}` |  |

## Functions
| Function | Description (digest) |
| --- | --- |
| [CanInteract](CanInteract.md) |  |
| [OnBeginSimulation](OnBeginSimulation.md) |  |
| [OnSucceed](OnSucceed.md) |  |
| [InteractMessage](InteractMessage.md) |  |
