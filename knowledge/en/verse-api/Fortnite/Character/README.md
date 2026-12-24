# Character (module)

> Summary: The module that holds input actions for the controls Fortnite already has: jumping, sprinting, firing and so on.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Input/Character`

## How to use it
Pass one to `GetInputEvents` on [player_input](../../Verse/player_input/README.md) to hear when that player presses the control. It follows the player's own key bindings, so you always listen for "the jump button".

This waits until the player presses jump.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Input/Character }
using { /Verse.org/Input }
using { /Verse.org/Simulation }

WaitForJump(Player:player)<suspends>:void =
    if (Input := GetPlayerInput[Player]):
        Input.GetInputEvents(Jump).BeginDetectEvent.Await()
```

## Behavior and notes
- `Move` carries a `vector3` with the direction and strength of the stick. The others are `logic`.
- The three names ending in `Mapping` are `input_mapping`s for `AddInputMapping`.
- For keys of your own, make an input action asset ([input mapping](../../../uefn/03_UI_Presentation/MenuInputMapping.md)).

## Values
| Name | Type | Description |
| --- | --- | --- |
| `Move` | `input_action(vector3)` | Moving |
| `Jump` | `input_action(logic)` | Jump |
| `Crouch` | `input_action(logic)` | Crouch |
| `Sprint` | `input_action(logic)` | Sprint |
| `Interact` | `input_action(logic)` | Interact |
| `WeaponPrimary` | `input_action(logic)` | The weapon's primary action |
| `WeaponSecondary` | `input_action(logic)` | The weapon's secondary action |
| `Reload` | `input_action(logic)` | Reload |
| `TraversalMapping` | `input_mapping` | The movement controls |
| `RangedWeaponMapping` | `input_mapping` | The ranged weapon controls |
| `InteractMapping` | `input_mapping` | The interact controls |

## Related
- [player_input](../../Verse/player_input/README.md)
- [input_events](../../Verse/input_events/README.md)
