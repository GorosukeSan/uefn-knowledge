# play_animation_instance.IsPlaying

> Summary: Helper function that succeeds if the state is Playing, BlendingIn, or BlendingOut.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Animation/PlayAnimation`

## Declaration
```verse
# Helper function that succeeds if the state is Playing, BlendingIn, or BlendingOut.
IsPlaying<public>()<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/Assets }
using { /Fortnite.com/Characters }
using { /Fortnite.com/Animation/PlayAnimation }
using { /UnrealEngine.com/Temporary/Diagnostics }

isplaying_example := class(creative_device):
    @editable
    Button:button_device = button_device{}

    @editable
    Animation:?animation_sequence = false

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Sequence := Animation?, Character := Agent.GetFortCharacter[], Controller := Character.GetPlayAnimationController[]):
            Instance := Controller.Play(Sequence)
            if (Instance.IsPlaying[]):
                Print("再生中")
            else:
                Print("再生していない")
```
