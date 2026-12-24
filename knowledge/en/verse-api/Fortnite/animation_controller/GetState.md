# animation_controller.GetState

> Summary: Returns the current state of this `animation_controller`.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices/CreativeAnimation`

## Declaration
```verse
# Returns the current state of this `animation_controller`.
GetState<native><public>()<transacts>:animation_controller_state
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- v44.00: `animation_controller of a prop: GetState → Play with nothing set → SetAnimation (up 300cm in 1 second, then forward 200cm in the next 1 second, OneShot) → Play → AwaitNextKeyframe → position → to the end` → `state=NotSet await=NotPlaying | set=Stopped play=Playing await=Reached moved=(L=0.000000,U=300.000000,F=0.345969) await=Reached moved=(L=0.000000,U=300.000000,F=200.000000) end=Stopped | stop moved=(L=0.000000,U=300.000000,F=200.000000) valid=1 ev=key1,key2,done`
- v44.00: `400 cm up in 2 s → Pause after 0.5 s → wait 0.5 s (does it stay still?) → Play to resume → Stop after 0.5 s → position (does it return to the start?)` → `pause=Paused up=100.175631 later=100.175631 | resume=Playing up=200.352597 | stop=Stopped up=200.352597`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Devices/CreativeAnimation }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/SpatialMath }
using { /UnrealEngine.com/Temporary/Diagnostics }

# Reads the animation state and plays the animation if it is not already playing.
getstate_example := class(creative_device):
    @editable
    Prop:creative_prop = creative_prop{}

    OnBegin<override>()<suspends>:void =
        if (Controller := Prop.GetAnimationController[]):
            State := Controller.GetState()
            if (State = animation_controller_state.Stopped):
                Controller.Play()
            else if (State = animation_controller_state.AnimationNotSet):
                Print("No animation is set")
```
