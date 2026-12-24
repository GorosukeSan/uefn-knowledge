# shooting_range_target_device

> Summary: A shooting target that pops up and lies down. It tells you when it was hit, and when the hit was a bullseye.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it for target practice, or for a switch that opens a door when shot. The official documentation calls it *Target Dummy*. For targets that move along a rail, use [shooting_range_target_track_device](../shooting_range_target_track_device/README.md).

## How to use it
Targets pop up one at a time at random, and each one shot before it goes down is counted.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Random }
using { /Verse.org/Simulation }

target_gallery_device := class(creative_device):

    @editable
    StartButton:button_device = button_device{}

    @editable
    Targets:[]shooting_range_target_device = array{}

    @editable
    ShowSeconds:float = 1.5

    @editable
    ResultMessage:hud_message_device = hud_message_device{}

    ScoreText<localizes>(Score:int):message = "Hits: {Score}"

    OnBegin<override>()<suspends>:void =
        for (Target : Targets):
            Target.PopDown()
        StartButton.InteractedWithEvent.Await()
        var Score:int = 0
        for (Turn := 1..20, Target := Shuffle(Targets)[0]):
            IsHit := ShowTarget(Target)
            if (IsHit?):
                set Score += 1
        ResultMessage.SetText(ScoreText(Score))
        ResultMessage.Show()

    # Returns true if the target was hit in time
    ShowTarget(Target:shooting_range_target_device)<suspends>:logic =
        Target.PopUp()
        IsHit := race:
            block:
                Target.HitEvent.Await()
                true
            block:
                Sleep(ShowSeconds)
                false
        Target.PopDown()
        Sleep(0.5)
        IsHit
```

By default, a target that went down stands up again by itself after two seconds. When code decides which target appears, as in this example, set both *Reset Time Type* and *Pop Up Delay Type* to *Never* in the Details panel.

`PopUp` raises the target and `PopDown` lays it flat. `HopUp` and `HopDown` shift a raised target slightly to make it harder to hit.

There are three hit events. `HitEvent` is any hit, `BullseyeHitEvent` a hit in the center, and `KnockdownEvent` arrives when it has taken enough damage to fall. Pick one of them for scoring. If several of them give points, a single shot may be counted more than once.

None of them tells you who fired. That is fine for a single player, but to score players separately you need to decide whose target it is by place or by turn.

## Declaration
```verse
# A single customizable pop up target that can be hit by `agent`s to trigger various events.
shooting_range_target_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when the target is hit in the bullseye area.
    BullseyeHitEvent<public>:listenable(tuple()) = external {}

    # Signaled when the target is hit by an `agent`.
    HitEvent<public>:listenable(tuple()) = external {}

    # Signaled when the target takes enough damage to get knocked down.
    KnockdownEvent<public>:listenable(tuple()) = external {}

    # Signaled when the target moves up slightly, making it harder to hit.
    HopUpEvent<public>:listenable(tuple()) = external {}

    # Signaled when the target moves down slightly, making it harder to hit.
    HopDownEvent<public>:listenable(tuple()) = external {}

    # Signaled when the target moves from laying flat to standing upright.
    PopUpEvent<public>:listenable(tuple()) = external {}

    # Signaled when the target moves from standing upright to laying flat.
    PopDownEvent<public>:listenable(tuple()) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Resets the target to its initial settings.
    (/Fortnite.com/Devices/shooting_range_target_device:)Reset<public>():void = external {}

    # Moves an active (standing upright) target up slightly, in an effort to make it harder to hit.
    HopUp<public>():void = external {}

    # Moves an active (standing upright) target down slightly, in an effort to make it harder to hit.
    HopDown<public>():void = external {}

    # Causes a target to transition from lying flat (inactive) to standing upright (active).
    PopUp<public>():void = external {}

    # Causes a target to transition from standing upright (active) to lying flat (inactive).
    PopDown<public>():void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `BullseyeHitEvent` | `listenable(tuple())` | Signaled when the target is hit in the bullseye area. |
| `HitEvent` | `listenable(tuple())` | Signaled when the target is hit by an `agent`. |
| `KnockdownEvent` | `listenable(tuple())` | Signaled when the target takes enough damage to get knocked down. |
| `HopUpEvent` | `listenable(tuple())` | Signaled when the target moves up slightly. |
| `HopDownEvent` | `listenable(tuple())` | Signaled when the target moves down slightly. |
| `PopUpEvent` | `listenable(tuple())` | Signaled when the target moves from laying flat to standing upright. |
| `PopDownEvent` | `listenable(tuple())` | Signaled when the target moves from standing upright to laying flat. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables this device. |
| `Disable` | Disables this device. |
| `Reset` | Resets the target to its initial settings. |
| `HopUp` | Moves a standing target up slightly. |
| `HopDown` | Moves a standing target down slightly. |
| `PopUp` | Raises the target from lying flat to standing upright. |
| `PopDown` | Lays the target flat. |

## Related
- [Shooting range (learn.gorosuke.net)](https://learn.gorosuke.net/en/mini-game/basic/shooting-range/)
