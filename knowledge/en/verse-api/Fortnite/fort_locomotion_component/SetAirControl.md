# fort_locomotion_component.SetAirControl

> Summary: fort_locomotion_component.SetAirControl
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetAirControl<native><public>(NewAirControl:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_locomotion_component.SetAirControl(0.5) → read back AirControl → restore` → `before=0.950000 afterSet=0.500000 restored=0.950000`

## Specification (declarations)
- The `@editable_number` of that field is minimum 0.000000 and maximum 1.000000 (digest). How values outside this range passed to `SetAirControl` are handled is not verified in the editor.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 空中での制御のしやすさ（エアコントロール）を設定する。
setaircontrol_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
            Entity := Character.GetEntity[]
            Comp := Entity.GetComponent[fort_locomotion_component]
        then:
            Comp.SetAirControl(1.0)
```
