# fort_sprint_component.SetShoulderBash

> Summary: fort_sprint_component.SetShoulderBash
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetShoulderBash<native><public>(NewShoulderBash:logic)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_sprint_component.SetShoulderBash(false) → read back ShoulderBash → restore` → `before=t afterSet=f restored=t`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# ShoulderBash を設定する（公開フィールド ShoulderBash で読める）。
setshoulderbash_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
            Entity := Character.GetEntity[]
            Comp := Entity.GetComponent[fort_sprint_component]
        then:
            Comp.SetShoulderBash(true)
```
