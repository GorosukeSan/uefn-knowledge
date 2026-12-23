# offer_interactable_component.InteractMessage

> Summary: offer_interactable_component.InteractMessage
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Marketplace`

## Declaration
```verse
InteractMessage<override>(Agent:agent)<decides><reads>:message = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Overriding base functions

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Outside the scene → attach to an entity, 0.3 seconds → CanInteract, InteractMessage, SucceededEventHandle → Disable (no purchase operation)` → `offScene can=ok handle=none | inScene can=ok handle=some msg=Inspect offer name / <img id="MTXIcon"/> 100 | disabled can=ok`

## Example
```verse
using { /UnrealEngine.com/Marketplace }
using { /Verse.org/Simulation }

interactmessage_example := class(offer_interactable_component):
    InteractMessage<override>(Agent:agent)<decides><reads>:message =
        (super:)InteractMessage[Agent]
```
