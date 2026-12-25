# Motion for appearing, disappearing and floating

> Summary: How to add short motion effects, such as a spawned object popping in or snapping out, or a small prop floating gently. Appearing and disappearing use scale easing; floating uses a looping `keyframe_delta` animation.
> Applies to: UEFN v44.00

## Problem / Background
- Spawning or deleting instantly looks abrupt.
- An object that is mid-disappearance stays in counts and checks.

## Solution

### 1. Appear and disappear with scale easing
- Interpolate between the current size and 0.01x with `1 - (1 - t)^2`, setting the Transform every frame. Position and rotation use the values of that moment every frame, so it also works on moving objects.
- To make something appear, start it without waiting via `spawn{GrowIn(Seconds)}`.
- To make something disappear, first set an "exiting" flag and remove it from the count, shrink it with `spawn{}`, then `RemoveFromParent`.

(type-checked, v44.00)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

# Makes the attached entity pop up to size at the start
grow_in_component<public> := class<final_super>(component):
    @editable
    GrowSeconds<public>:float = 0.3

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        spawn{GrowIn(GrowSeconds)}

    GrowIn(Seconds:float)<suspends>:void =
        Full := Entity.GetGlobalTransform().Scale
        Start := GetSimulationElapsedTime()
        loop:
            T := Min((GetSimulationElapsedTime() - Start) / Seconds, 1.0)
            K := 1.0 - (1.0 - T) * (1.0 - T)
            Current := Entity.GetGlobalTransform()   # position and rotation: the values of that moment, every frame
            Entity.SetGlobalTransform(transform{Translation := Current.Translation, Rotation := Current.Rotation, Scale := Full * Max(K, 0.01)})
            if (T >= 1.0):
                break
            Sleep(0.0)
```
- APIs used (digest (v43.00)): `(entity).GetGlobalTransform()` / `SetGlobalTransform(transform)` (`/Verse.org/SceneGraph`), `transform` and `vector3 * float` (`/Verse.org/SpatialMath`), `GetSimulationElapsedTime()` (`/Verse.org/Simulation`). Do not mix them with the types of the old `/UnrealEngine.com/Temporary/SpatialMath`.

#### Exit sample (shrink, then remove)

(type-checked, v44.00)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

# Shrinks the attached entity, then removes it
shrink_out_component<public> := class<final_super>(component):
    @editable
    ShrinkSeconds<public>:float = 0.3

    # true while exiting. Whoever counts uses this value to leave it out
    var IsExiting<public>:logic = false

    # Caller: call this when you want it gone. A second call does nothing
    Remove<public>():void =
        if (IsExiting = false):
            set IsExiting = true
            spawn{ShrinkOut(ShrinkSeconds)}

    ShrinkOut(Seconds:float)<suspends>:void =
        Full := Entity.GetGlobalTransform().Scale
        Start := GetSimulationElapsedTime()
        loop:
            T := Min((GetSimulationElapsedTime() - Start) / Seconds, 1.0)
            K := 1.0 - (1.0 - T) * (1.0 - T)
            Current := Entity.GetGlobalTransform()
            Entity.SetGlobalTransform(transform{Translation := Current.Translation, Rotation := Current.Rotation, Scale := Full * Max(1.0 - K, 0.01)})
            if (T >= 1.0):
                break
            Sleep(0.0)
        Entity.RemoveFromParent()
```
- Whoever counts excludes objects whose `IsExiting` is true from the alive count. `Remove()` is called by whatever decided to remove the object (damage handling, a timer and so on).

### 2. Floating a creative_prop: an AnimationController keyframe_delta loop
- On `Prop.GetAnimationController[]`, call `SetAnimation(..., ?Mode := animation_mode.Loop)` with two `keyframe_delta` (a rise and a fall, Z plus and minus, EaseInOut), then `Play()`.
- Verse does not have to move it every frame.
- v44.00 added `keyframe_delta.DeltaTransform:(/Verse.org/SpatialMath:)transform`, and `DeltaLocation` / `DeltaRotation` (types of the old `Temporary/SpatialMath`) now have default values (digest (v44.00)). When writing new code, pass only `DeltaTransform` and you avoid the old SpatialMath types. When both are passed, translation is added, rotation applies the `DeltaTransform` rotation after `DeltaRotation`, and scale is multiplied. With `Loop`, make the totals of translation and rotation 0.

```verse
# Only the rise. The fall is the same shape with the sign of Z reversed; inside the branch where `GetAnimationController[]` succeeds, put the two in an array and pass it to `SetAnimation`
# Rise  (an example of the v44.00 and later style)
Up := keyframe_delta:
    DeltaTransform := (/Verse.org/SpatialMath:)transform{Translation := (/Verse.org/SpatialMath:)vector3{Up := 30.0}}
    Time := 1.0
    Interpolation := InterpolationTypes.EaseInOut
```
- Up to v43.12, `keyframe_delta` required `DeltaLocation` / `DeltaRotation` (types of `/UnrealEngine.com/Temporary/SpatialMath`) and had no `DeltaTransform`.

### 3. Use a prop's Death Particles for the effect at the moment it breaks
- No Verse is needed to play an effect at the moment a prop breaks. In the prop's Blueprint, set "Can Be Damaged" to Yes, search for "effects" in the Blueprint Class Editor, and choose an effect for "Death Particles". A sound (Death Sound) can be chosen in the same place (official documentation).
- To set the prop's health, set "Modify Prop Health" on a Prop Manipulator device to Yes and enter "Prop Health", then place the device touching the target prop or cover it with a zone. A zone also affects other props inside it (see [Why sequencer cutscenes break in a session](SequencerSessionBehavior.md), section 3).

### 4. For moving floors and rotating obstacles that should push players, use the prop mover
- To push players with a moving object, use `prop_mover_device`. "On Player Collision Behavior" chooses what happens on contact: Continue (keep going), Stop, Reverse or Push (force the player out of the way). "Player Damage On Collision" is 10 by default, so set it to 0 if you only want to push (official documentation).
- To rotate, set Movement Mode to Rotation. It cannot move and rotate at the same time. With "Prop Selection" set to From Reference, you specify the prop by reference. "Rotation Pivot Point" chooses the center of rotation: Object Pivot, Object Center or Prop Mover Position.

## Anti-patterns
- Keep counting an object mid-disappearance as alive.
- Implementing floating with a per-frame `MoveTo` in Verse.

## Related
- [Why sequencer cutscenes break in a session](SequencerSessionBehavior.md)
- [02_SceneGraphDesign/RuntimeEntityConstruction](../02_SceneGraphDesign/RuntimeEntityConstruction.md)
