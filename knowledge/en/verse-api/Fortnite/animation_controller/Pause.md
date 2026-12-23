# animation_controller.Pause

> Summary: Pauses the animation if it is already playing.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices/CreativeAnimation`

## Declaration
```verse
# Pauses the animation if it is already playing.
Pause<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Verified (v44.00, in the editor; GetState is Paused and the prop's height stopped changing): `400 cm up in 2 s → Pause after 0.5 s → wait 0.5 s (does it stay still?) → Play to resume → Stop after 0.5 s → position (does it return to the start?)` → `pause=Paused up=100.175631 later=100.175631 | resume=Playing up=200.352597 | stop=Stopped up=200.352597`

## Example
```verse
using { /Fortnite.com/Devices/CreativeAnimation }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 再生中のアニメーションを一時停止する。
pause_example := class(creative_device):
    @editable
    Prop:creative_prop = creative_prop{}

    OnBegin<override>()<suspends>:void =
        if:
            Controller := Prop.GetAnimationController[]
        then:
            Controller.Pause()
```
