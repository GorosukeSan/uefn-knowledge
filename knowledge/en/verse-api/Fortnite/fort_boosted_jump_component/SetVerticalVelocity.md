# fort_boosted_jump_component.SetVerticalVelocity

> Summary: fort_boosted_jump_component.SetVerticalVelocity
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetVerticalVelocity<native><public>(NewVerticalVelocity:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_boosted_jump_component.SetVerticalVelocity(2000.0) → read VerticalVelocity back → restore` → `before=80.000000 afterSet=2000.000000 restored=80.000000`

## Specification (declarations)
- The `@editable_number` of that field is minimum 0.000000 and maximum 10000.000000 (digest). How values outside this range passed to `SetVerticalVelocity` are handled is not verified in the editor.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# VerticalVelocity を設定する（公開フィールド VerticalVelocity で読める）。
setverticalvelocity_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
            Entity := Character.GetEntity[]
            Comp := Entity.GetComponent[fort_boosted_jump_component]
        then:
            Comp.SetVerticalVelocity(600.0)
```
