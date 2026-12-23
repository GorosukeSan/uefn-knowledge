# offer_interactable_component

> Summary: offer_interactable_component
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/Marketplace`

## Declaration
```verse
offer_interactable_component<native><public> := class(interactable_component):
    @editable
    var Offer<public>:offer

    var SucceededEventHandle<public>:?cancelable = external {}

    CanInteract<native><native_callable><override>(Agent:agent)<decides><reads>:void

    OnBeginSimulation<override>():void = external {}

    OnSucceed<protected>(Agent:agent):void = external {}

    InteractMessage<override>(Agent:agent)<decides><reads>:message = external {}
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
