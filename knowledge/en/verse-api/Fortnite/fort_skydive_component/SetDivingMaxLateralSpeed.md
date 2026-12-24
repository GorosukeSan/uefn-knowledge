# fort_skydive_component.SetDivingMaxLateralSpeed

> Summary: fort_skydive_component.SetDivingMaxLateralSpeed
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetDivingMaxLateralSpeed<native><public>(NewDivingMaxLateralSpeed:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- v44.00: `fort_skydive_component.SetDivingMaxLateralSpeed(1111.0) → read back DivingMaxLateralSpeed → restore` → `before=2400.000000 afterSet=1111.000000 restored=2400.000000`

## Specification (declarations)
- The `@editable_number` of that field is minimum 0.000000 and maximum 10000.000000 (digest).

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Sets DivingMaxLateralSpeed (readable through the public field DivingMaxLateralSpeed).
setdivingmaxlateralspeed_example := class(creative_device):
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
            Comp.SetDivingMaxLateralSpeed(600.0)
```
