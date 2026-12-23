# animation_controller.Play

> Summary: Starts or resumes playback of the animation.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices/CreativeAnimation`

## Declaration
```verse
# Starts or resumes playback of the animation.
Play<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Verified (v44.00, in the editor; change of GetState, the prop's position and keyframe events): `animation_controller of a prop: GetState → Play with nothing set → SetAnimation (up 300cm in 1 second, then forward 200cm in the next 1 second, OneShot) → Play → AwaitNextKeyframe → position → to the end` → `state=NotSet await=NotPlaying | set=Stopped play=Playing await=Reached moved=(L=0.000000,U=300.000000,F=0.345969) await=Reached moved=(L=0.000000,U=300.000000,F=200.000000) end=Stopped | stop moved=(L=0.000000,U=300.000000,F=200.000000) valid=1 ev=key1,key2,done`

## Example
```verse
using { /Fortnite.com/Devices/CreativeAnimation }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# アニメーションの再生を開始、または再開する。
play_example := class(creative_device):
    @editable
    Prop:creative_prop = creative_prop{}

    OnBegin<override>()<suspends>:void =
        if:
            Controller := Prop.GetAnimationController[]
        then:
            Controller.Play()
```
