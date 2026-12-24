# capture_area_device.Neutralize

> Summary: Clears control of this device for all teams.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Clears control of this device for all teams.
Neutralize<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `GiveControl(P) → subscribe to NeutralizeEvent and Neutralize → GiveControl(P) again` → `neutralizeEvents=1 giveControlAgainEvents=1`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# Returns it to a state not captured by any team (NeutralizeEvent).
neutralize_example := class(creative_device):
    @editable
    Target:capture_area_device = capture_area_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Neutralize()
```
