# animation_controller.SetAnimation

> Summary: Sets the animation for the `animation_controller`. Animations are processed in the order provided in `Keyframes`. See notes in `keyframe_delta` and `animation_mode` for more details on controlling the animations.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices/CreativeAnimation`

## Declaration
```verse
# Sets the animation for the `animation_controller`. Animations are processed in the order provided in `Keyframes`. See notes in `keyframe_delta` and `animation_mode` for more details on controlling the animations.
SetAnimation<public>(Keyframes:[]keyframe_delta, ?Mode:animation_mode):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Verified (v44.00, in the editor; change of GetState and the prop moving by exactly the specified amount): `animation_controller of a prop: GetState → Play with nothing set → SetAnimation (up 300cm in 1 second, then forward 200cm in the next 1 second, OneShot) → Play → AwaitNextKeyframe → position → to the end` → `state=NotSet await=NotPlaying | set=Stopped play=Playing await=Reached moved=(L=0.000000,U=300.000000,F=0.345969) await=Reached moved=(L=0.000000,U=300.000000,F=200.000000) end=Stopped | stop moved=(L=0.000000,U=300.000000,F=200.000000) valid=1 ev=key1,key2,done`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Devices/CreativeAnimation }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/SpatialMath }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 小道具を 200cm 持ち上げ、行きと帰りを繰り返す（PingPong）。
setanimation_example := class(creative_device):
    @editable
    Prop:creative_prop = creative_prop{}

    OnBegin<override>()<suspends>:void =
        if (Controller := Prop.GetAnimationController[]):
            Rise := keyframe_delta{
                DeltaLocation := vector3{X := 0.0, Y := 0.0, Z := 200.0},
                Time := 1.5,
                Interpolation := InterpolationTypes.EaseInOut}
            Controller.SetAnimation(array{Rise}, ?Mode := animation_mode.PingPong)
            Controller.Play()
```
