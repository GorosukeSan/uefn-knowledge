# creative_prop.GetAnimationController

> Summary: Gets the [animation_controller](../animation_controller/README.md) that gives a prop a fixed motion. It suits things that keep repeating, such as shuttling floors and spinning obstacles.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns an `animation_controller` used to animate `Prop`. Only a subset of `creative_prop` types can be animated, though this may change in the future. A few examples of props that cannot be animated yet are:
# * Walls attached to buildings
# * Treasure chests
# * Loot llamas
(Prop:creative_prop).GetAnimationController<public>()<transacts><decides>:animation_controller = external {}
```

## How to use it
Describe the motion with `keyframe_delta`, pass it to `SetAnimation`, and start it with `Play`. This floor travels 6 m sideways and back, and a lever stops and restarts it.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Devices/CreativeAnimation }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }
using { /UnrealEngine.com/Temporary/Diagnostics }

# A shuttling floor. Each pull of the lever stops it or starts it again
shuttle_floor_device := class(creative_device):
    @editable
    Platform:creative_prop = creative_prop{}

    @editable
    LeverButton:button_device = button_device{}

    # Direction and distance in cm
    @editable
    Travel:vector3 = vector3{Left := 600.0}

    @editable
    TravelSeconds:float = 3.0

    OnBegin<override>()<suspends>:void =
        if (Controller := Platform.GetAnimationController[]):
            Step := keyframe_delta:
                DeltaTransform := transform{Translation := Travel}
                Time := TravelSeconds
                Interpolation := InterpolationTypes.EaseInOut
            Controller.SetAnimation(array{Step}, ?Mode := animation_mode.PingPong)
            loop:
                Controller.Play()
                LeverButton.InteractedWithEvent.Await()
                Controller.Pause()
                LeverButton.InteractedWithEvent.Await()
        else:
            Print("This prop cannot be animated")
```

`DeltaTransform` is the change from the previous position, not a destination. `animation_mode.PingPong` goes back the way it came, `Loop` starts again from the beginning, and `OneShot` ends after one run.

## When it fails
It fails for props that cannot be animated, such as building walls, treasure chests and loot llamas, and when no prop is assigned to the field. It worked on a placed wooden crate (v44.00). Try another prop, or move it with `MoveTo`.

## Compared with MoveTo
For doors and elevators, where something happens after arrival, `MoveTo` is easier to write in order. Calling `MoveTo` stops the animation on the same prop, so choose one of the two.

## Related
- [keyframe_delta](../keyframe_delta/README.md)
- [animation_mode](../animation_mode/README.md)
- [Moving platform sample](../../../uefn/06_Samples/MovingPlatform.md)
