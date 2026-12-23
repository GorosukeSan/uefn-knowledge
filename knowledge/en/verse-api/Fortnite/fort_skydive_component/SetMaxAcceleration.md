# fort_skydive_component.SetMaxAcceleration

> Summary: fort_skydive_component.SetMaxAcceleration
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetMaxAcceleration<native><public>(NewMaxAcceleration:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_skydive_component.SetMaxAcceleration(321.0) → read MaxAcceleration back → restore` → `before=4096.000000 afterSet=321.000000 restored=4096.000000`

## Specification (declarations)
- The `@editable_number` of that field is minimum 0.000000 and maximum 100000.000000 (digest). How values outside this range passed to `SetMaxAcceleration` are handled is not verified in the editor.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# スカイダイブ中の最大加速度を`float`で設定する。
setmaxacceleration_example := class(creative_device):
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
            Comp.SetMaxAcceleration(1.0)
```
