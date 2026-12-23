# offer_interactable_component.OnSucceed

> Summary: offer_interactable_component.OnSucceed
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/Marketplace`

## Declaration
```verse
OnSucceed<protected>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- `<protected>`: can be called only from inside a derived class
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Notes
- Because of `<protected>`, it can only be called from inside a derived class.

## Example
```verse
using { /UnrealEngine.com/Marketplace }
using { /Verse.org/Simulation }

onsucceed_example := class(offer_interactable_component):
    OnSucceed<override>(Agent:agent):void =
        (super:)OnSucceed(Agent)
        Print("purchase done")
```
