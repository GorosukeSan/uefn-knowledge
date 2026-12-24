# fort_skydive_component.SetDivingLateralFriction

> Summary: fort_skydive_component.SetDivingLateralFriction
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetDivingLateralFriction<native><public>(NewDivingLateralFriction:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- v44.00: `fort_skydive_component.SetDivingLateralFriction(0.3) → read DivingLateralFriction back → restore` → `before=1.500000 afterSet=0.300000 restored=1.500000`

## Specification (declarations)
- The `@editable_number` of that field is minimum 0.000000 and maximum 100.000000 (digest).

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Sets DivingLateralFriction (readable through the public field DivingLateralFriction).
setdivinglateralfriction_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
            Entity := Character.GetEntity[]
            Comp := Entity.GetComponent[fort_skydive_component]
        then:
            Comp.SetDivingLateralFriction(2.0)
```
