# available_input_devices

> Summary: A struct of `logic` values that tells which of gamepad, keyboard, mouse and touch the player has at hand.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Input`

## When to use it
Read it from `AvailableInputDevices` on [player_input](../player_input/README.md). Use it to offer choices that match the hardware, such as listing gamepad controls only for players who have one connected.

To know what the player is using right now, read [PreferredInputMethod](../input_method/README.md) instead. Some people play on the keyboard with a gamepad plugged in, so this struct is not suited to choosing a prompt such as "Press E".

## How to use it
(type-checked, v44.10)
```verse
using { /Verse.org/Input }
using { /Verse.org/Simulation }

# Succeeds if the settings screen should list the gamepad controls
ShouldListGamepad<public>(Player:player)<transacts><decides>:void =
    Input := GetPlayerInput[Player]
    Input.AvailableInputDevices.Gamepad?

# Succeeds if the layout should switch to large buttons for fingers
ShouldUseLargeButtons<public>(Player:player)<transacts><decides>:void =
    Input := GetPlayerInput[Player]
    Input.AvailableInputDevices.Touch?
    # Not needed while playing with a gamepad, even on a touch device
    Input.PreferredInputMethod = input_method.Touch
```

Read it just before you show the screen. The values change when a gamepad is connected or removed during play.

`GetPlayerInput[]` can fail right after a player joins. Both functions then fail too, so the caller should keep the normal layout in that case.

## Behavior and notes
Not every field means "connected".

| Field | Meaning |
| --- | --- |
| `Gamepad` | Becomes `true` when one is connected and `false` when it is removed |
| `Keyboard`, `Mouse` | Always `true` on desktop. They do not tell you whether one is really connected |
| `Touch` | Whether the device supports touch. Does not change during play |

Before v44.00, `Keyboard` and `Mouse` were also `true` on consoles and mobile because of a bug.

## Declaration
```verse
# Flags for input devices currently available to the player. Updates at runtime as devices connect or disconnect. `Touch` is a platform capability and does not change during a session. On desktop, `Keyboard` and `Mouse` report the platform's capability and are always true.
available_input_devices<native><public> := struct:
    Gamepad<native><public>:logic = external {}

    Keyboard<native><public>:logic = external {}

    Mouse<native><public>:logic = external {}

    Touch<native><public>:logic = external {}
```

## Related
- [input_method](../input_method/README.md)
- [UI and input for touch devices](../../../uefn/03_UI_Presentation/TouchInputUI.md)
