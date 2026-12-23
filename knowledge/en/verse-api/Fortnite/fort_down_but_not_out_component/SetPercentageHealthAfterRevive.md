# fort_down_but_not_out_component.SetPercentageHealthAfterRevive

> Summary: fort_down_but_not_out_component.SetPercentageHealthAfterRevive
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetPercentageHealthAfterRevive<native><public>(NewPercentageHealthAfterRevive:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_down_but_not_out_component.SetPercentageHealthAfterRevive(0.5) → read back PercentageHealthAfterRevive → restore` → `before=30.000002 afterSet=0.500000 restored=30.000002`

## Specification (declarations)
- The `@editable_number` of that field is minimum 0.000000 and maximum 100.000000 (digest). How values outside this range passed to `SetPercentageHealthAfterRevive` are handled is not verified in the editor.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 蘇生後に回復する体力の割合を設定する。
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
