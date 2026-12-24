# fort_locomotion_component.SetAirControl

> Summary: fort_locomotion_component.SetAirControl
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetAirControl<native><public>(NewAirControl:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- v44.00: `fort_locomotion_component.SetAirControl(0.5) → read back AirControl → restore` → `before=0.950000 afterSet=0.500000 restored=0.950000`

## Specification (declarations)
- The `@editable_number` of that field is minimum 0.000000 and maximum 1.000000 (digest).

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Sets how easy it is to steer in the air (air control).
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
