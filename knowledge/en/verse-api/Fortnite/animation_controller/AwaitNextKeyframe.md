# animation_controller.AwaitNextKeyframe

> Summary: Suspends at the callsite until the next `keyframe_delta` is finished. This will also return if the animation is aborted or not playing. See `await_next_keyframe_result` if your code needs to take different paths based on why `AwaitNextKeyframe` returned.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices/CreativeAnimation`

## Declaration
```verse
# Suspends at the callsite until the next `keyframe_delta` is finished. This will also return if the animation is aborted or not playing. See `await_next_keyframe_result` if your code needs to take different paths based on why `AwaitNextKeyframe` returned.
AwaitNextKeyframe<native><public>()<suspends>:await_next_keyframe_result
```

## Properties (from the declaration)
- Async (call it in a `<suspends>` context or with `spawn`)

## Behavior in the editor
- Verified (v44.00, in the editor; return value (Reached) and the prop's position at that time): `animation_controller of a prop: GetState → Play with nothing set → SetAnimation (up 300cm in 1 second, then forward 200cm in the next 1 second, OneShot) → Play → AwaitNextKeyframe → position → to the end` → `state=NotSet await=NotPlaying | set=Stopped play=Playing await=Reached moved=(L=0.000000,U=300.000000,F=0.345969) await=Reached moved=(L=0.000000,U=300.000000,F=200.000000) end=Stopped | stop moved=(L=0.000000,U=300.000000,F=200.000000) valid=1 ev=key1,key2,done`
- Partially verified (v44.00, in the editor): `While moving, TeleportTo elsewhere → the result and state of AwaitNextKeyframe → restore` → `valid=1 teleport=1 await=no return in 5s state=Playing valid=1`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Devices/CreativeAnimation }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/SpatialMath }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 再生を始めて、次のキーフレームに着くまで待つ。
awaitnextkeyframe_example := class(creative_device):
    @editable
    Prop:creative_prop = creative_prop{}

    OnBegin<override>()<suspends>:void =
        if (Controller := Prop.GetAnimationController[]):
            Controller.Play()
            Result := Controller.AwaitNextKeyframe()
            if (Result = await_next_keyframe_result.KeyframeReached):
                Print("次のキーフレームに着いた")
            else:
                Print("着く前に止まった")
```
