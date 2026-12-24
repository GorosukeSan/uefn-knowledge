# class_designer_device.IsOfClass

> Summary: Is true if `Agent` is on *Class* defined by this device.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Is true if `Agent` is on *Class* defined by this device.
IsOfClass<public>(Agent:agent)<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- v44.00: `Number of GetClassMembers and IsOfClass(P)` → `members=1 isOfClass=1`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# Succeeds if `Agent` belongs to the *Class* defined by this device (`<decides>`).
isofclass_example := class(creative_device):
    @editable
    Target:class_designer_device = class_designer_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Target.IsOfClass[Agent]):
            Print("IsOfClass succeeded")
        else:
            Print("IsOfClass failed")
```
