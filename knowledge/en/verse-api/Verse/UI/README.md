# UI (module-level functions and values)
> Summary: Input actions for operating menus (switch tabs, go back, use, drop and so on), and the mappings that group them.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Input/UI`

## When to use it
While a screen is open with `ui_input_mode.All`, character actions such as jump do not arrive. Receive the actions here instead to operate the screen.

The mappings are off by default. Turn on the one that contains the action you want with `AddInputMapping`, and remove it when the screen closes.

## Actions and default keys
Each mapping is followed by the actions it contains.

| Mapping | Action | Keyboard | Gamepad |
| --- | --- | --- | --- |
| `MenuNavigationMapping` | `NextTab` / `PreviousTab` | E / Q | Right shoulder / left shoulder |
| | `NextPage` / `PreviousPage` | C / Z | Right trigger / left trigger |
| | `Back` | Esc | Back button |
| `InventoryMenuMapping` | `Use` | F | Top face button |
| | `Inspect` | I | Left face button |
| | `Sort` | V | Right stick press |
| | `Drop` | X | Left stick press |
| `CraftingMenuMapping` | `Craft` | F | Top face button |
| | `Inspect` | I | Left face button |
| | `Favorite` | V | Right stick press |
| | `Scrap` | X | Left stick press |
| `MapMenuMapping` | `Track` | F | Top face button |
| | `PlaceMarker` | P | Left face button |
| | `Reset` | R | Left stick press |
| | `ToggleView` | V | Right stick press |
| | `ZoomIn` / `ZoomOut` | Z / X | Left trigger / right trigger |

`TouchMapping` receives positions pressed with a finger or the mouse and goes with `PointerSelect`, `PointerZoom` and `PointerRotate`. These three pass a `vector3`, while the other actions pass a `logic` ([touch UI](../../../uefn/03_UI_Presentation/TouchInputUI.md)).

## How to use it
While the menu is open, this example switches tabs with E and Q and closes with Esc.

(type-checked, v44.10)
```verse
using { /Verse.org/Assets }
using { /Verse.org/Input }
using { /Verse.org/Input/UI }
using { /Verse.org/Simulation }

tab_menu := class:
    TabCount:int = 3
    var CurrentTab:int = 0

    # Call this after adding the screen, and remove the screen when it returns
    Run(Player:player)<suspends>:void =
        if (Input := GetPlayerInput[Player]):
            Input.AddInputMapping(MenuNavigationMapping)
            defer:
                Input.RemoveInputMapping(MenuNavigationMapping)
            race:
                WatchTab(Input, NextTab, 1)
                WatchTab(Input, PreviousTab, -1)
                Input.GetInputEvents(Back).BeginDetectEvent.Await()

    WatchTab(Input:player_input, Action:input_action(logic), Step:int)<suspends>:void =
        loop:
            Input.GetInputEvents(Action).BeginDetectEvent.Await()
            if (NewTab := Mod[CurrentTab + Step, TabCount]):
                set CurrentTab = NewTab
```

For "one press, one step", use `BeginDetectEvent`. `TriggerActivationEvent` may arrive twice, on press and on release, and make the menu skip a tab.

If two screens use the same mapping, removing it when one closes stops the input of the other. Count the screens that use it and remove it only at 0 ([input while a menu is open](../../../uefn/03_UI_Presentation/MenuInputMapping.md)).

## Related
- [player_input](../player_input/README.md)
- [ui_input_mode](../../UnrealEngine/ui_input_mode/README.md)
- [input_events](../input_events/README.md)
