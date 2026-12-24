# fort_mantle_component.SetMinLedgeHeightInWater

> Summary: fort_mantle_component.SetMinLedgeHeightInWater
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetMinLedgeHeightInWater<native><public>(NewMinLedgeHeightInWater:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- v44.00: `fort_mantle_component.SetMinLedgeHeightInWater(40.0) → read MinLedgeHeightInWater back → restore` → `before=140.000000 afterSet=40.000000 restored=140.000000`

## Specification (declarations)
- The `@editable_number` of that field is minimum 0.000000 and maximum 10000.000000 (digest).

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Sets MinLedgeHeightInWater (readable through the public field MinLedgeHeightInWater).
setminledgeheightinwater_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
            Entity := Character.GetEntity[]
            Comp := Entity.GetComponent[fort_mantle_component]
        then:
            Comp.SetMinLedgeHeightInWater(200.0)
```
