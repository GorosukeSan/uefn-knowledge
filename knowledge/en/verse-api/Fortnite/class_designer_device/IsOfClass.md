# class_designer_device.IsOfClass

> Summary: Is true if `Agent` is on *Class* defined by this device.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Is true if `Agent` is on *Class* defined by this device.
IsOfClass<public>(Agent:agent)<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Number of GetClassMembers and IsOfClass(P)` → `members=1 isOfClass=1`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# `Agent` がこのデバイスで定義された *Class* に属していれば成功する（`<decides>`）。
isofclass_example := class(creative_device):
    @editable
    Target:class_designer_device = class_designer_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Target.IsOfClass[Agent]):
            Print("IsOfClass が成功した")
        else:
            Print("IsOfClass が失敗した")
```
