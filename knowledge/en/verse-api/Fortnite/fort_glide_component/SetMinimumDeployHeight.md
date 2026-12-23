# fort_glide_component.SetMinimumDeployHeight

> Summary: fort_glide_component.SetMinimumDeployHeight
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetMinimumDeployHeight<native><public>(NewMinimumDeployHeight:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_glide_component.SetMinimumDeployHeight(800.0) → read back MinimumDeployHeight → restore` → `before=576.000000 afterSet=800.000000 restored=576.000000`

## Specification (declarations)
- The `@editable_number` of that field is minimum 0.000000 and maximum 100000.000000 (digest). How values outside this range passed to `SetMinimumDeployHeight` are handled is not verified in the editor.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# グライダーを展開できる最低高度を設定する。
setminimumdeployheight_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
            Entity := Character.GetEntity[]
            Comp := Entity.GetComponent[fort_glide_component]
        then:
            Comp.SetMinimumDeployHeight(200.0)
```
