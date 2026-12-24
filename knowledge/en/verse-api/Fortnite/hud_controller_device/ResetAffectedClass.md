# hud_controller_device.ResetAffectedClass

> Summary: Resets the *Affected Class* option to its starting value.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Resets the *Affected Class* option to its starting value.
ResetAffectedClass<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `UpdateAffectedTeam(P) → UpdateAffectedClass(P) → ResetAffectedTeam → ResetAffectedClass → Disable → Enable` → `no error`
<!-- CHK:BEGIN -->
- v44.00: `Enable / Disable of beacon, map_indicator, hud_controller, barrier, radio and signal_remote twice each, and add to / remove from the list called in succession (does a runtime error occur?)` → `all called`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# Resets the *Affected Class* option to its initial value.
resetaffectedclass_example := class(creative_device):
    @editable
    Target:hud_controller_device = hud_controller_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.ResetAffectedClass()
```
