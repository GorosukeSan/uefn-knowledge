# offer_interactable_component.CanInteract

> Summary: offer_interactable_component.CanInteract
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Marketplace`

## Declaration
```verse
CanInteract<native><native_callable><override>(Agent:agent)<decides><reads>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Overriding base functions
- Called from native code (many of these are meant to be overridden, for example event receivers)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Outside the scene → attach to an entity, 0.3 seconds → CanInteract, InteractMessage, SucceededEventHandle → Disable (no purchase operation)` → `offScene can=ok handle=none | inScene can=ok handle=some msg=Inspect offer name / <img id="MTXIcon"/> 100 | disabled can=ok`

## Example
```verse
using { /UnrealEngine.com/Marketplace }
using { /Verse.org/Simulation }

caninteract_example := class(offer_interactable_component):
    CanInteract<override>(Agent:agent)<decides><reads>:void =
        (super:)CanInteract[Agent]
```
