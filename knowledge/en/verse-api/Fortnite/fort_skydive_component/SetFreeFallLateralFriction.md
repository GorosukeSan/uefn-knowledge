# fort_skydive_component.SetFreeFallLateralFriction

> Summary: fort_skydive_component.SetFreeFallLateralFriction
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetFreeFallLateralFriction<native><public>(NewFreeFallLateralFriction:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_skydive_component.SetFreeFallLateralFriction(0.2) → read back FreeFallLateralFriction → restore` → `before=0.800000 afterSet=0.200000 restored=0.800000`

## Specification (declarations)
- The `@editable_number` of that field is minimum 0.000000 and maximum 100.000000 (digest). How values outside this range passed to `SetFreeFallLateralFriction` are handled is not verified in the editor.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# FreeFallLateralFriction を設定する（公開フィールド FreeFallLateralFriction で読める）。
setfreefalllateralfriction_example := class(creative_device):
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
            Comp.SetFreeFallLateralFriction(2.0)
```
