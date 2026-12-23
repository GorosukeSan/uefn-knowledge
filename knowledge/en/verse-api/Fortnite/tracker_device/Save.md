# tracker_device.Save

> Summary: Saves tracked progress for `Agent`. Only valid if *Use Persistence* is set to *Use*.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Saves tracked progress for `Agent`. Only valid if *Use Persistence* is set to *Use*.
Save<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Notes
- Effective only when *Use Persistence* is *Use*.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

save_example := class(creative_device):
    @editable
    Device:tracker_device = tracker_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Device.Save(Agent)
```
