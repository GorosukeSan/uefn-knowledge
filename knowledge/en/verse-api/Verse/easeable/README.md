# easeable

> Summary: The interface for ending an animation smoothly instead of cutting it off. You get it from `Easeable` on the result of `PlaySkeletalAnimation[]`.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## How to use it
Call `EaseOut()` when you want it to end early. With no argument it uses the length set when playback began, and with an [easing_window](../easing_window/README.md) it uses that one.

This ends a sitting animation gently when the character stands up, and quickly when it is hit.

(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

SitUntilDone(Actor:entity, Sit:skeletal_animation, StoodUp:event(), Hit:event())<suspends>:void =
    # Standing up uses the 0.8 seconds set here
    Slow := easing_window{Duration := 0.8}
    if (Playing := Actor.PlaySkeletalAnimation[Sit, ?EaseOutWindow := Slow]):
        race:
            block:
                StoodUp.Await()
                Playing.Easeable.EaseOut()
            block:
                Hit.Await()
                Playing.Easeable.EaseOut(easing_window{Duration := 0.1})
```

## Behavior and notes
Calling it while already easing out, or after it has finished, has no effect, so you do not need to check whether it is still playing.

It is `@experimental`, so you cannot use it in a published island.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4100}
@experimental
# Interface used to trigger easing behaviors
easeable<public> := interface<epic_internal>(cancelable):
    # Trigger an ease-out.
    # Triggering an ease-out again when already easing-out, or when fully eased-out has no effect
    (/Verse.org/SceneGraph/easeable:)EaseOut<public>()<transacts>:void

    # Trigger an ease-out. If an easing_window is provided here, then it will override any previously provided window.
    # Triggering an ease-out again when already easing-out, or when fully eased-out has no effect
    (/Verse.org/SceneGraph/easeable:)EaseOut<public>(EaseOutWindow:easing_window)<transacts>:void
```

## Functions
| Function | Description |
| --- | --- |
| `EaseOut` | Ends it smoothly. An `easing_window` passed here overrides the one given at playback |

## Related
- [play_skeletal_animation_result](../play_skeletal_animation_result/README.md)
- [skeletal_animation](../skeletal_animation/README.md)
