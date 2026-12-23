# input_method

> Summary: Represents the player's current preferred input method.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Input`

## Declaration
```verse
# Represents the player's current preferred input method.
input_method<native><public> := enum<open>:
    KeyboardAndMouse
    Gamepad
    Touch
```

## Specification
- Digest description: the input method the player currently prefers. Updated when switching between keyboard/mouse, gamepad and touch.

## Example
```verse
using { /Verse.org/Input }
using { /Verse.org/Input/UI }
using { /Verse.org/Assets }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/Verse }

IsTouch(I:player_input):logic =
    case (I.PreferredInputMethod):
        input_method.Touch => true
        _ => false
```
