# play_animation_instance.GetState

> Summary: Returns the state of the animation playback.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Animation/PlayAnimation`

## Declaration
```verse
# Returns the state of the animation playback.
GetState<native><public>()<transacts>:play_animation_state
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/Assets }
using { /Fortnite.com/Characters }
using { /Fortnite.com/Animation/PlayAnimation }
using { /UnrealEngine.com/Temporary/Diagnostics }

getstate_example := class(creative_device):
    @editable
    Button:button_device = button_device{}

    @editable
    Animation:?animation_sequence = false

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Sequence := Animation?, Character := Agent.GetFortCharacter[], Controller := Character.GetPlayAnimationController[]):
            Instance := Controller.Play(Sequence)
            case (Instance.GetState()):
                play_animation_state.Playing => Print("再生中")
                _ => Print("再生中以外")
```
