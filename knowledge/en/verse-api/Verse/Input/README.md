# Input (GetPlayerInput)

> Summary: The module for receiving player controls. Start with `GetPlayerInput[Player]` and receive events through the [player_input](../player_input/README.md) it returns.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Input`

## GetPlayerInput
It takes a `player`, not an `agent`. From a device event, convert first with `player[Agent]`. An NPC is not a `player`, so the conversion fails there.

The function can fail, so call it in the condition of an `if`. It may fail right after a player joins. To receive controls from everyone, wait a little and try again until it succeeds. The example in [player_input](../player_input/README.md) shows such a loop.

`/UnrealEngine.com/ControlInput` has a function with the same name that returns a deprecated type. Add a `using` only for `/Verse.org/Input`.

## Types in this module
| Type | Use |
| --- | --- |
| [player_input](../player_input/README.md) | Entry point for one player: getting events and switching mappings |
| [input_events](../input_events/README.md) | The press, release and other events of one action |
| [input_method](../input_method/README.md) | The input method in use, for choosing prompts |
| [available_input_devices](../available_input_devices/README.md) | Connected devices |
| [input_event](../input_event/README.md), [input_evaluation_phase](../input_evaluation_phase/README.md), [InputPriorities](../InputPriorities/README.md) | Used with the experimental `Subscribe` |

The actions themselves (`Jump`, `NextTab`) are in other modules ([input_action](../input_action/README.md)).

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
# Access input-related data and settings for a player.
GetPlayerInput<native><public>(Player:player)<transacts><decides>:player_input
```
