# fort_mantle_component.SetMinLedgeHeight

> Summary: fort_mantle_component.SetMinLedgeHeight
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetMinLedgeHeight<native><public>(NewMinLedgeHeight:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_mantle_component.SetMinLedgeHeight(70.0) → read back MinLedgeHeight → restore` → `before=245.000000 afterSet=70.000000 restored=245.000000`

## Specification (declarations)
- The `@editable_number` of that field is minimum 0.000000 and maximum 10000.000000 (digest). How values outside this range passed to `SetMinLedgeHeight` are handled is not verified in the editor.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# MinLedgeHeight を設定する（公開フィールド MinLedgeHeight で読める）。
setminledgeheight_example := class(creative_device):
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
            Comp.SetMinLedgeHeight(200.0)
```
