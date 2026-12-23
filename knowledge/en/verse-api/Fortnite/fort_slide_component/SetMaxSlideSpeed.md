# fort_slide_component.SetMaxSlideSpeed

> Summary: fort_slide_component.SetMaxSlideSpeed
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetMaxSlideSpeed<native><public>(NewMaxSlideSpeed:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_slide_component.SetMaxSlideSpeed(1600.0) → read back MaxSlideSpeed → restore` → `before=1200.000000 afterSet=1600.000000 restored=1200.000000`

## Specification (declarations)
- The `@editable_number` of that field is minimum 0.000000 and maximum 10000.000000 (digest). How values outside this range passed to `SetMaxSlideSpeed` are handled is not verified in the editor.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# MaxSlideSpeed を設定する（公開フィールド MaxSlideSpeed で読める）。
setmaxslidespeed_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
            Entity := Character.GetEntity[]
            Comp := Entity.GetComponent[fort_slide_component]
        then:
            Comp.SetMaxSlideSpeed(600.0)
```
