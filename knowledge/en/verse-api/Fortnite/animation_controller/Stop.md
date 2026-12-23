# animation_controller.Stop

> Summary: Stops playback and resets the animation to the first keyframe. Also resets the prop transform. Calling this method is valid while the animation is in the `Playing` or `Paused` states.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices/CreativeAnimation`

## Declaration
```verse
# Stops playback and resets the animation to the first keyframe. Also resets the prop transform. Calling this method is valid while the animation is in the `Playing` or `Paused` states.
Stop<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Verified (v44.00, in the editor; GetState is Stopped and the prop's height stopped changing): `400 cm up in 2 s → Pause after 0.5 s → wait 0.5 s (does it stay still?) → Play to resume → Stop after 0.5 s → position (does it return to the start?)` → `pause=Paused up=100.175631 later=100.175631 | resume=Playing up=200.352597 | stop=Stopped up=200.352597`

## Example
```verse
using { /Fortnite.com/Devices/CreativeAnimation }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 再生を止めて最初のキーフレームに戻し、プロップのトランスフォームもリセットする。
stop_example := class(creative_device):
    @editable
    Prop:creative_prop = creative_prop{}

    OnBegin<override>()<suspends>:void =
        if:
            Controller := Prop.GetAnimationController[]
        then:
            Controller.Stop()
```
