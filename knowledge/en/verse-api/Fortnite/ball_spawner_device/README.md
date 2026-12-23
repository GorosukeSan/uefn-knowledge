# ball_spawner_device

> Summary: Used to spawn various types of balls. Can be used to control HUD elements related to the spawned balls.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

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
| Function | Description (digest) |
| --- | --- |
| [ShowHUD](ShowHUD.md) | Shows the floating HUD Icons to players, if these have been configured by the device. |
| [HideHUD](HideHUD.md) | Hides the floating HUD Icons from players, if these have been configured by the device. |

## Behavior in the editor
<!-- CHK:BEGIN -->
