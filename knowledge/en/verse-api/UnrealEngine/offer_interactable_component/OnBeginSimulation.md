# offer_interactable_component.OnBeginSimulation

> Summary: offer_interactable_component.OnBeginSimulation
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Marketplace`

## Declaration
```verse
OnBeginSimulation<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Outside the scene → attach to an entity, 0.3 seconds → CanInteract, InteractMessage, SucceededEventHandle → Disable (no purchase operation)` → `offScene can=ok handle=none | inScene can=ok handle=some msg=Inspect offer name / <img id="MTXIcon"/> 100 | disabled can=ok`

## Example
```verse
using { /UnrealEngine.com/Marketplace }
using { /Verse.org/Simulation }

onbeginsimulation_example := class(offer_interactable_component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        Print("offer ready")
```
