# explosive_device.Explode

> Summary: Triggers this device to explode. Passes `Agent` as the instigator of the resulting `ExplodedEvent`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Triggers this device to explode. Passes `Agent` as the instigator of the resulting `ExplodedEvent`.
Explode<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->
- Partially verified (v44.00, in the editor): `Hide → Show → Explode(P) → 1 second → ExplodedEvent → Reset → Explode(P) → 1 second → number of ExplodedEvent` → `first=1 secondWithoutReset=1 afterReset=2`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# このデバイスを爆発させる。
explode_example := class(creative_device):
    @editable
    Target:explosive_device = explosive_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Explode(Agent)
```
