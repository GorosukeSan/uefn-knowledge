# fort_down_but_not_out_component.SetPercentageHealthAfterRevive

> Summary: fort_down_but_not_out_component.SetPercentageHealthAfterRevive
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetPercentageHealthAfterRevive<native><public>(NewPercentageHealthAfterRevive:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- v44.00: `fort_down_but_not_out_component.SetPercentageHealthAfterRevive(0.5) → read back PercentageHealthAfterRevive → restore` → `before=30.000002 afterSet=0.500000 restored=30.000002`

## Specification (declarations)
- The `@editable_number` of that field is minimum 0.000000 and maximum 100.000000 (digest).

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Sets the percentage of health restored after revival.
setpercentagehealthafterrevive_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
            Entity := Character.GetEntity[]
            Comp := Entity.GetComponent[fort_down_but_not_out_component]
        then:
            Comp.SetPercentageHealthAfterRevive(1.0)
```
