# fort_character.GetPlayAnimationController

> Summary: Get the play_animation_controller for the specified character.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
# Get the play_animation_controller for the specified character.
(InCharacter:fort_character).GetPlayAnimationController<native><public>()<transacts><decides>:play_animation_controller
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.GetPlayAnimationController(...)` on a value of `fort_character`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetPlayAnimationController[] of the player` → `ok`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Fortnite.com/Animation/PlayAnimation }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 指定したキャラクターの `play_animation_controller` を返す。
getplayanimationcontroller_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
        then:
            if (Result := Character.GetPlayAnimationController[]):
                Print("GetPlayAnimationController で値が取れた")
            else:
                Print("GetPlayAnimationController が失敗した")
```
