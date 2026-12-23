# play_animation_controller.Play

> Summary: Start an animation sequence and obtain an instance to query and manipulate.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Animation/PlayAnimation`

## Declaration
```verse
# Start an animation sequence and obtain an instance to query and manipulate.
Play<public>(AnimationSequence:animation_sequence, ?Layer:play_animation_layer = external {}, ?PlayRate:float = external {}, ?PlayCount:float = external {}, ?StartPositionSeconds:float = external {}, ?BlendInTime:float = external {}, ?BlendOutTime:float = external {}):play_animation_instance
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/Assets }
using { /Fortnite.com/Characters }
using { /Fortnite.com/Animation/PlayAnimation }
using { /UnrealEngine.com/Temporary/Diagnostics }

play_example := class(creative_device):
    @editable
    Button:button_device = button_device{}

    @editable
    Animation:?animation_sequence = false

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Sequence := Animation?, Character := Agent.GetFortCharacter[], Controller := Character.GetPlayAnimationController[]):
            Instance := Controller.Play(Sequence, ?PlayRate := 1.0)
            Print("アニメーションを開始した")
```
