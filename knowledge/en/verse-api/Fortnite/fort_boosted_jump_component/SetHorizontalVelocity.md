# fort_boosted_jump_component.SetHorizontalVelocity

> Summary: fort_boosted_jump_component.SetHorizontalVelocity
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetHorizontalVelocity<native><public>(NewHorizontalVelocity:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_boosted_jump_component.SetHorizontalVelocity(900.0) → read back HorizontalVelocity → restore` → `before=1024.000000 afterSet=900.000000 restored=1024.000000`

## Specification (declarations)
- The `@editable_number` of that field is minimum 0.000000 and maximum 10000.000000 (digest). How values outside this range passed to `SetHorizontalVelocity` are handled is not verified in the editor.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# HorizontalVelocity を設定する（公開フィールド HorizontalVelocity で読める）。
sethorizontalvelocity_example := class(creative_device):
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
            Comp.SetHorizontalVelocity(600.0)
```
