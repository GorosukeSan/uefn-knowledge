# input_trigger_device.IsHeld

> Summary: Succeeds if `Agent` is currently holding the input.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Succeeds if `Agent` is currently holding the input.
IsHeld<public>(Agent:agent)<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- v44.00: `IsHeld(P) → Register(P) → IsHeld → Unregister → UnregisterAll → Disable → Enable (no input)` → `held0=0 afterRegister=0`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# Succeeds while `Agent` is holding the input (`<decides>`).
isheld_example := class(creative_device):
    @editable
    Target:input_trigger_device = input_trigger_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Target.IsHeld[Agent]):
            Print("IsHeld succeeded")
        else:
            Print("IsHeld failed")
```
