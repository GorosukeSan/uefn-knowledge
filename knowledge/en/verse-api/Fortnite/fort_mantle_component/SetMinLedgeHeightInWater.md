# fort_mantle_component.SetMinLedgeHeightInWater

> Summary: fort_mantle_component.SetMinLedgeHeightInWater
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetMinLedgeHeightInWater<native><public>(NewMinLedgeHeightInWater:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_mantle_component.SetMinLedgeHeightInWater(40.0) → read MinLedgeHeightInWater back → restore` → `before=140.000000 afterSet=40.000000 restored=140.000000`

## Specification (declarations)
- The `@editable_number` of that field is minimum 0.000000 and maximum 10000.000000 (digest). How values outside this range passed to `SetMinLedgeHeightInWater` are handled is not verified in the editor.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# MinLedgeHeightInWater を設定する（公開フィールド MinLedgeHeightInWater で読める）。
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
