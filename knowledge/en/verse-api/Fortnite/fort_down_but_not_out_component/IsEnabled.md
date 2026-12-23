# fort_down_but_not_out_component.IsEnabled

> Summary: fort_down_but_not_out_component.IsEnabled
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
IsEnabled<native><override>()<transacts><decides>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_down_but_not_out_component: IsEnabled → Disable → IsEnabled → Enable → IsEnabled` → `default=t afterDisable=f afterEnable=t`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /UnrealEngine.com/Temporary/Diagnostics }

# コンポーネントが有効なら成功し、無効なら失敗する（`<decides>`）。
isenabled_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
            Entity := Character.GetEntity[]
            Comp := Entity.GetComponent[fort_down_but_not_out_component]
        then:
            if (Comp.IsEnabled[]):
                Print("IsEnabled が成功した")
            else:
                Print("IsEnabled が失敗した")
```
