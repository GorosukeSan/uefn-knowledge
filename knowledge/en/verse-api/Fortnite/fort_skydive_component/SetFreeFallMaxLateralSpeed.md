# fort_skydive_component.SetFreeFallMaxLateralSpeed

> Summary: fort_skydive_component.SetFreeFallMaxLateralSpeed
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetFreeFallMaxLateralSpeed<native><public>(NewFreeFallMaxLateralSpeed:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_skydive_component.SetFreeFallMaxLateralSpeed(900.0) → read FreeFallMaxLateralSpeed back → restore` → `before=1200.000000 afterSet=900.000000 restored=1200.000000`

## Specification (declarations)
- The `@editable_number` of that field is minimum 0.000000 and maximum 10000.000000 (digest). How values outside this range passed to `SetFreeFallMaxLateralSpeed` are handled is not verified in the editor.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# FreeFallMaxLateralSpeed を設定する（公開フィールド FreeFallMaxLateralSpeed で読める）。
setfreefallmaxlateralspeed_example := class(creative_device):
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
            Comp.SetFreeFallMaxLateralSpeed(600.0)
```
