# easing_window

> Summary: The setting for how long, and with what easing curve, an animation blends in or out.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## How to use it
Pass it as `EaseInWindow` or `EaseOutWindow` to `PlaySkeletalAnimation[]`, or to `EaseOut` on an [easeable](../easeable/README.md).

(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/Verse/Easing }

# Starts waving over 0.3 s and returns to the pose over 0.8 s
Wave(Actor:entity, Animation:skeletal_animation):void =
    Quick := easing_window{Easing := EaseOut, Duration := 0.3}
    Slow := easing_window{Easing := EaseInOut, Duration := 0.8}
    if (Actor.PlaySkeletalAnimation[Animation, ?EaseInWindow := Quick, ?EaseOutWindow := Slow]):
        Print("waving")
    else:
        Print("could not play")
```

When a character goes from standing to waving, a short `Duration` looks crisp and a long one looks soft.

`Offset` moves the blend earlier or later in seconds. A positive value on the ease-in delays it. A negative offset on the ease-in, or a positive one on the ease-out, lets you see the target held still.

## Behavior and notes
It is `@experimental`, so you cannot use it in a published island.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4100}
@experimental
# An easing function combined with a relative time window
easing_window<native><public> := struct<concrete>:
    # Easing function to apply
    (/Verse.org/SceneGraph/easing_window:)Easing<native>:type {_(:float)<reads>:float} = external {}

    @editable
    # Duration of the easing window in seconds
    Duration<native>:float = external {}

    @editable
    # Offset of the easing window in seconds
    # The offset allows the window to be moved later or earlier relative to the easing modifier’s internal timeline.
    # For example, moving the ease-in window later (ie +Offset) would cause the blend to happen later - ie delay it.
    # For -ve offsets to ease-in and +ve offsets to ease-out, this has the effect of allowing ‘frozen’ states of targets
    # to be observed (for time-varying targets).
    Offset<native>:float = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Easing` | `type {_(:float)<reads>:float}` | The easing function. Those in the [Easing](../Easing/README.md) module fit |
| `Duration` | `float` | Length of the blend in seconds |
| `Offset` | `float` | How many seconds to shift the blend |
