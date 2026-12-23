# powerup_device.HasEffect

> Summary: Returns the `Agent` has the powerup's effect (or another of the same type) applied to them.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the `Agent` has the powerup's effect (or another of the same type) applied to them.
HasEffect<public>(Agent:agent)<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

haseffect_example := class(creative_device):
    @editable
    Device:health_powerup_device = health_powerup_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Device.HasEffect[Agent]):
            Print("効果が適用中")
        else:
            Print("効果なし")
```
