# fort_down_but_not_out_component.SetTimeToRevive

> Summary: fort_down_but_not_out_component.SetTimeToRevive
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetTimeToRevive<native><public>(NewTimeToRevive:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_down_but_not_out_component.SetTimeToRevive(7.0) → read back TimeToRevive → restore` → `before=10.000000 afterSet=7.000000 restored=10.000000`

## Specification (declarations)
- The `@editable_number` of that field is minimum 0.000000 and maximum 3600.000000 (digest). How values outside this range passed to `SetTimeToRevive` are handled is not verified in the editor.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 蘇生に必要な時間を設定する。
settimetorevive_example := class(creative_device):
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
            Comp.SetTimeToRevive(2.0)
```
