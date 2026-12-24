# Gameplay (module-level functions and values)

> Summary: The module of input mappings for use during gameplay. It holds only `HotbarMapping`, for the hotbar (v44.10).
> Applies to: UEFN v44.10 | Module: `/Verse.org/Input/Gameplay`

## How to use it
Pass it to `AddInputMapping` on [player_input](../player_input/README.md) to start receiving the actions in the mapping for that player. Remove it with `RemoveInputMapping` when you are done.

(type-checked, v44.10)
```verse
using { /Verse.org/Input }
using { /Verse.org/Simulation }

EnableHotbar(Player:player):void =
    if (Input := GetPlayerInput[Player]):
        Input.AddInputMapping(Gameplay.HotbarMapping)

DisableHotbar(Player:player):void =
    if (Input := GetPlayerInput[Player]):
        Input.RemoveInputMapping(Gameplay.HotbarMapping)
```

## Values
| Name | Type | Description |
| --- | --- | --- |
| `HotbarMapping` | `input_mapping` | Input for the hotbar |

## Related
- [player_input](../player_input/README.md)
- [input_action](../input_action/README.md)
