# ControlInput (module)

> Summary: The old module for receiving player input. It is deprecated; use the functions of the same name in `/Verse.org/Input`.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/ControlInput`

## What to use instead
First change `using { /UnrealEngine.com/ControlInput }` to `using { /Verse.org/Input }`. You call `GetPlayerInput[]` the same way. The events have new names; see the table on [input_events](../input_events/README.md).

(type-checked, v44.10)
```verse
using { /Fortnite.com/Input/Character }
using { /Verse.org/Input }
using { /Verse.org/Simulation }

WaitForCrouch(Player:player)<suspends>:void =
    if (Input := GetPlayerInput[Player]):
        Input.GetInputEvents(Crouch).BeginDetectEvent.Await()
```

With both `using` lines, `GetPlayerInput` becomes ambiguous, so remove the old one completely.

## Functions
| Function | Description |
| --- | --- |
| `GetPlayerInput` | Deprecated. Use `GetPlayerInput` from `/Verse.org/Input` |

## Related
- [player_input](../../Verse/player_input/README.md)
- [input_events](../../Verse/input_events/README.md)
