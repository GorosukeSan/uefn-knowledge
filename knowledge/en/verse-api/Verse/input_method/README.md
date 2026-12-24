# input_method

> Summary: The input method a player is using right now: keyboard and mouse, gamepad or touch. Use it to show the right instructions.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Input`

## How to use it
Read it from `PreferredInputMethod` on [player_input](../player_input/README.md). It changes when the player switches devices mid-game, so read it right before you show the instructions rather than once at join.

(type-checked, v44.10)
```verse
using { /Verse.org/Input }
using { /Verse.org/Simulation }

KeyboardHint<localizes>:message = "Press E to open"
GamepadHint<localizes>:message = "Press the button to open"
TouchHint<localizes>:message = "Tap to open"

GetOpenHint(Player:player)<transacts>:message =
    if (Input := GetPlayerInput[Player]):
        case (Input.PreferredInputMethod):
            input_method.Gamepad => GamepadHint
            input_method.Touch => TouchHint
            _ => KeyboardHint
    else:
        KeyboardHint
```

More values may be added later, so `case` needs a `_` branch. To know only which devices are connected, look at [available_input_devices](../available_input_devices/README.md).

## Declaration
```verse
# Represents the player's current preferred input method.
input_method<native><public> := enum<open>:
    KeyboardAndMouse
    Gamepad
    Touch
```

## Values
| Value | Meaning |
| --- | --- |
| `KeyboardAndMouse` | Keyboard and mouse |
| `Gamepad` | Gamepad |
| `Touch` | Touch |
