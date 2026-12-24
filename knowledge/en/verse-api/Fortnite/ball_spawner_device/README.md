# ball_spawner_device

> Summary: Spawns a ball that players can roll and kick. Verse can only show or hide the HUD icon that marks the ball.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it for ball games like soccer or puzzles where players carry a ball. Size, weight and bounce are set on the device. It has no events for Verse, so the ball cannot tell you that it entered a goal. If your code needs the ball's position, build it from a physics-enabled [creative_prop](../creative_prop/README.md) instead.

## How to use it
A button starts the match here, and the ball is marked on screen only until it ends.

`ShowHUD` and `HideHUD` work only when the HUD icon is set up on the device. *HUD Icon* is off by default, so turn it on first.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

ball_match_device := class(creative_device):

    @editable
    StartButton:button_device = button_device{}

    @editable
    Ball:ball_spawner_device = ball_spawner_device{}

    @editable
    MatchSeconds:float = 180.0

    OnBegin<override>()<suspends>:void =
        # Hidden until the match starts
        Ball.HideHUD()
        loop:
            StartButton.InteractedWithEvent.Await()
            Ball.ShowHUD()
            Sleep(MatchSeconds)
            # Hide it when the match is over
            Ball.HideHUD()
```

By default the icon is visible only within 20 meters and with nothing in between. On a large field, raise *Hide HUD Icon at* and turn off *Requires Line of Sight*.

## Declaration
```verse
# Used to spawn various types of balls. Can be used to control HUD elements related to the spawned balls.
ball_spawner_device<public> := class<concrete><final>(creative_device_base):
    # Shows the floating HUD Icons to players, if these have been configured by the device.
    ShowHUD<public>():void = external {}

    # Hides the floating HUD Icons from players, if these have been configured by the device.
    HideHUD<public>():void = external {}
```

## Functions
| Function | Description |
| --- | --- |
| `ShowHUD` | Shows the HUD icon for the ball, if it is set up on the device. |
| `HideHUD` | Hides the HUD icon. |
