# InputPriorities (module-level functions and values)

> Summary: Constants for the priority you pass to `Subscribe` on [player_input](../player_input/README.md). Receivers with higher values get input events first.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Input/InputPriorities`

## How to use it
Choose as if stacking screens: `Modal` for a confirmation dialog, `Menu` for a full-screen menu, `HUD` for things used while playing, and `Game` for normal gameplay.

You can also sit between two levels. The values are `rational`, which cannot be added directly, so turn them into an `int` with `Floor` first. Here the front panel of a menu goes before the one behind it.

(type-checked, v44.10)
```verse
using { /Verse.org/Input }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Both panels receive input from the same player
SubscribePanels(Input:player_input, Back:entity, Front:entity):[]cancelable =
    array:
        Input.Subscribe(Back, InputPriorities.Menu)
        Input.Subscribe(Front, Floor(InputPriorities.Menu) + 1)
```

Receivers with the same priority get events in the order they subscribed. See [input_event](../input_event/README.md) for the receiving side.

## Behavior and notes
This module and the `Subscribe` you pass the values to are both `@experimental`, so you cannot use them in a published island (v44.10).

## Values
| Name | Type | Description |
| --- | --- | --- |
| `Modal` | `rational` | The highest. Confirmation dialogs and the like |
| `Menu` | `rational` | Full-screen menus such as pause, inventory and shops |
| `HUD` | `rational` | Overlays used while playing, such as radial menus and quick slots |
| `Game` | `rational` | Normal gameplay. The lowest of the four |
