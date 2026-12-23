# hero_chest_device.Lock

> Summary: Lock the chest for `Agent`. Has no effect if the chest is open.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Lock the chest for `Agent`. Has no effect if the chest is open.
Lock<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# チェストを`Agent`に対してロックする。チェストが開いている場合は効果がない。
lock_example := class(creative_device):
    @editable
    Target:hero_chest_device = hero_chest_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Lock(Agent)
```
