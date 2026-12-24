# explosive_device.Show

> Summary: Shows this device in the world.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Shows this device in the world.
Show<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->
- v44.00: `Hide → Show → Explode(P) → 1 second → ExplodedEvent → Reset → Explode(P) → 1 second → number of ExplodedEvent` → `first=1 secondWithoutReset=1 afterReset=2`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# Shows this device in the world.
show_example := class(creative_device):
    @editable
    Target:explosive_device = explosive_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Show()
```
