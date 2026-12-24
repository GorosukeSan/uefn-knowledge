# input_action

> Summary: A type that stands for one action, such as "jump" or "next tab". You cannot create your own. Pass the constants provided to `GetInputEvents`.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Assets`

## Actions provided
| Module to add with `using` | Main constants |
| --- | --- |
| [/Fortnite.com/Input/Character](../../Fortnite/Character/README.md) | `Jump`, `Crouch`, `Sprint`, `Interact`, `Reload`, `WeaponPrimary`, `WeaponSecondary`, `Move` |
| [/Verse.org/Input/UI](../UI/README.md) | `NextTab`, `PreviousTab`, `Back`, `Use`, `Drop`, `PointerSelect` and others |

The type in the parentheses is the value that arrives with the action. Most are `input_action(logic)`, pressed or not. `Move`, `PointerSelect` and a few others are `input_action(vector3)` with a direction or position. The second parameter of your handler must have the same type.

## How to use it
Taking the action as a parameter lets you reuse the same waiting code for other actions.

(type-checked, v44.10)
```verse
using { /Verse.org/Assets }
using { /Verse.org/Input }
using { /Verse.org/Simulation }

# Waits until the given action is pressed
AwaitPress<public>(Input:player_input, Action:input_action(logic))<suspends>:void =
    Input.GetInputEvents(Action).BeginDetectEvent.Await()

# Returns true if pressed within the time limit
AwaitPressWithin<public>(Input:player_input, Action:input_action(logic), Seconds:float)<suspends>:logic =
    race:
        block:
            AwaitPress(Input, Action)
            true
        block:
            Sleep(Seconds)
            false
```

Call it as `AwaitPress(Input, Interact)`. The file that uses the `Interact` constant also needs `using { /Fortnite.com/Input/Character }`.

## Behavior and notes
- You cannot read which key is bound from this type. Prepare the key names for your prompts yourself, per input method.
- Do not sort actions by comparing them with `=`. Two references to the same action may not compare equal. Registering a separate function per action avoids the comparison.
- For `Move`, `Forward` is positive when moving forward and `Left` is positive when moving to the right, the opposite of its name. Flip the sign of `Left` before using it with positions (v43.10).

## Declaration
```verse
input_action<native><public>(t:type) := class<allocates><unique><computes><epic_internal>:
    (/Verse.org/Assets/input_action:)Assets_input_action_Variance<private>():tuple(t) = external {}
```

## Related
- [player_input](../player_input/README.md)
- [input_events](../input_events/README.md)
