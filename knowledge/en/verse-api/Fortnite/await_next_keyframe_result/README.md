# await_next_keyframe_result

> Summary: Why `AwaitNextKeyframe()` on [animation_controller](../animation_controller/README.md) returned.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices/CreativeAnimation`

## How to use it
This counts every point the prop reaches and leaves the loop when the movement ends.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices/CreativeAnimation }
using { /Verse.org/Simulation }

CountStops(Controller:animation_controller)<suspends>:int =
    var Stops:int = 0
    loop:
        Result := Controller.AwaitNextKeyframe()
        if (Result = await_next_keyframe_result.KeyframeReached):
            set Stops += 1
        else:
            break
    Stops
```

Repeat only while you get `KeyframeReached`. When nothing is playing, the function returns `NotPlaying` without waiting, so a `loop` that ignores the result spins without pause as soon as the prop stops.

## Behavior and notes
Do not count on `AnimationAborted`. When a playing prop was moved with `TeleportTo[]`, nothing had come back after five seconds (v44.00). Call `Stop()` before you move it another way, and add a time limit with `race` if your code cannot afford to wait forever.

## Declaration
```verse
# Results for `animation_controller.AwaitNextKeyframe` function.
await_next_keyframe_result<native><public> := enum:
    # The next keyframe has been reached successfully.
    KeyframeReached
    # No animation is currently playing and this function call has returned immediately.
    NotPlaying
    # The animation was canceled either due to the object being destroyed, becoming invalid, or because it was moved via some other API.
    AnimationAborted
```

## Values
| Value | Meaning |
| --- | --- |
| `KeyframeReached` | The next keyframe was reached |
| `NotPlaying` | Nothing was playing, so it returned at once |
| `AnimationAborted` | Cancelled because the prop was destroyed or moved some other way |

## Related
- [animation_controller](../animation_controller/README.md)
