# fort_locomotion_component.SetAcceleration

> Summary: fort_locomotion_component.SetAcceleration
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetAcceleration<native><public>(NewAcceleration:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- v44.00: `fort_locomotion_component.SetAcceleration(1500.0) → read Acceleration back → restore` → `before=700.000000 afterSet=1500.000000 restored=700.000000`

## Specification (declarations)
- The `@editable_number` of that field is minimum 0.000000 and maximum 100000.000000 (digest).

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Sets the acceleration.
setacceleration_example := class(creative_device):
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
            Comp.SetAcceleration(1.0)
```
