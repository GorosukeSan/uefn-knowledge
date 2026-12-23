# fort_hurdle_component.SetAutoHurdle

> Summary: fort_hurdle_component.SetAutoHurdle
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetAutoHurdle<native><public>(NewAutoHurdle:logic)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_hurdle_component.SetAutoHurdle(true) → read AutoHurdle back → restore` → `before=f afterSet=t restored=f`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# AutoHurdle を設定する（公開フィールド AutoHurdle で読める）。
setautohurdle_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
            Entity := Character.GetEntity[]
            Comp := Entity.GetComponent[fort_hurdle_component]
        then:
            Comp.SetAutoHurdle(true)
```
