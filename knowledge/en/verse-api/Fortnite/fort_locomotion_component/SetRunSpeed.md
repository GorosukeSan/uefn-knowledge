# fort_locomotion_component.SetRunSpeed

> Summary: fort_locomotion_component.SetRunSpeed
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetRunSpeed<native><public>(NewRunSpeed:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_locomotion_component.SetRunSpeed(345.0) → read RunSpeed back → restore` → `before=550.000000 afterSet=345.000000 restored=550.000000`

## Specification (declarations)
- The `@editable_number` of that field is minimum 0.000000 and maximum 10000.000000 (digest). How values outside this range passed to `SetRunSpeed` are handled is not verified in the editor.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 走る速度を設定する。
setrunspeed_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
            Entity := Character.GetEntity[]
            Comp := Entity.GetComponent[fort_locomotion_component]
        then:
            Comp.SetRunSpeed(600.0)
```
