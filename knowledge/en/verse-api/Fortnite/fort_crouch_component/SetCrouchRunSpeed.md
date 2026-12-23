# fort_crouch_component.SetCrouchRunSpeed

> Summary: fort_crouch_component.SetCrouchRunSpeed
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetCrouchRunSpeed<native><public>(NewCrouchRunSpeed:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_crouch_component.SetCrouchRunSpeed(333.0) → read CrouchRunSpeed back → restore` → `before=250.000000 afterSet=333.000000 restored=250.000000`

## Specification (declarations)
- The `@editable_number` of that field is minimum 0.000000 and maximum 10000.000000 (digest). How values outside this range passed to `SetCrouchRunSpeed` are handled is not verified in the editor.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# CrouchRunSpeed を設定する（公開フィールド CrouchRunSpeed で読める）。
setcrouchrunspeed_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
            Entity := Character.GetEntity[]
            Comp := Entity.GetComponent[fort_crouch_component]
        then:
            Comp.SetCrouchRunSpeed(600.0)
```
