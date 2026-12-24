# player_input.AddInputMapping

> Summary: Turns an input mapping on so that the actions in it send events. Call it to use dedicated keys only while a menu is open.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Input`

## When to use it
It temporarily enables actions that are normally off, for menu tabs, an inventory screen or a map. Character controls are on from the start, so you do not need it just to receive `Jump`.

| Mapping (`/Verse.org/Input/UI`) | Actions in it |
| --- | --- |
| `MenuNavigationMapping` | `NextTab`, `PreviousTab`, `NextPage`, `PreviousPage`, `Back` |
| `InventoryMenuMapping` | `Use`, `Inspect`, `Sort`, `Drop` |
| `CraftingMenuMapping` | `Craft`, `Inspect`, `Favorite`, `Scrap` and others |
| `MapMenuMapping` | `Track`, `PlaceMarker`, `Reset`, `ZoomIn`, `ZoomOut` and others |
| `TouchMapping` | `PointerSelect`, `PointerZoom`, `PointerRotate` |

## How to use it
This device opens a menu with a button, turns pages with E and Q, and closes with Esc.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Input }
using { /Verse.org/Input/UI }
using { /Verse.org/Simulation }
using { /Verse.org/Verse }

menu_command := enum:
    Next
    Previous
    Close

page_menu_device := class(creative_device):

    @editable
    OpenButton:button_device = button_device{}

    PageCount:int = 3

    OnBegin<override>()<suspends>:void =
        loop:
            Agent := OpenButton.InteractedWithEvent.Await()
            if (Player := player[Agent], Input := GetPlayerInput[Player]):
                RunMenu(Input)

    RunMenu(Input:player_input)<suspends>:void =
        Input.AddInputMapping(MenuNavigationMapping)
        defer:
            Input.RemoveInputMapping(MenuNavigationMapping)
        var Page:int = 1
        loop:
            Print("Page {Page}")
            case (AwaitCommand(Input)):
                menu_command.Next => set Page = Min(Page + 1, PageCount)
                menu_command.Previous => set Page = Max(Page - 1, 1)
                menu_command.Close => break

    AwaitCommand(Input:player_input)<suspends>:menu_command =
        race:
            block:
                Input.GetInputEvents(NextTab).BeginDetectEvent.Await()
                menu_command.Next
            block:
                Input.GetInputEvents(PreviousTab).BeginDetectEvent.Await()
                menu_command.Previous
            block:
                Input.GetInputEvents(Back).BeginDetectEvent.Await()
                menu_command.Close
```

The line right after `AddInputMapping` registers `RemoveInputMapping` with `defer`. The mapping is removed whether the menu closes with "back" or the task is stopped from outside, for example by a `race`.

If you forget to remove it, E and Esc keep acting as menu keys after the menu closes, and interacting or opening the Fortnite menu stops working (v43.10).

## Behavior and notes
- When two screens use the same mapping, the one that closes first turns it off for the other as well. Count the users and remove the mapping only when the count reaches 0 ([an example](../../../uefn/03_UI_Presentation/MenuInputMapping.md)).
- Do not call it repeatedly in a loop. Turn the mapping on once, when the screen opens.
- The Fortnite menu may take Esc, so `Back` does not always arrive. Put a close button on the screen as well.

## Declaration
```verse
# Adds the given input_mapping to the player, enabling the input_actions within it to be processed and execute events.
AddInputMapping<native><public>(InputMapping:input_mapping):void

# Removes the given input_mapping from the player, which will disable the input_actions within it from being processed and prevent them from executing events.
RemoveInputMapping<native><public>(InputMapping:input_mapping):void
```

## Related
- [player_input](README.md)
- [learn: menu input](https://learn.gorosuke.net/en/input-camera/input/ui-mapping/)
