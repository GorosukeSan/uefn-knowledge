# player_ui

> Summary: The screen of one player. UI built in Verse becomes visible only after you pass it to `AddWidget` here.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary/UI`

## When to use it
Get it with `GetPlayerUI[Player]`. Each player has their own screen, so to show something to everyone, repeat it for each player and create widgets for each. Events give you an `agent`, so check it with `player[Agent]` first; NPCs have no screen.

## How to use it
This example shows a menu only to whoever presses the button, and closes it when either choice is made.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Simulation }

# Shows a "heal or cancel" menu only to whoever presses the button
heal_menu_device := class(creative_device):
    @editable
    OpenButton:button_device = button_device{}

    @editable
    Healer:health_powerup_device = health_powerup_device{}

    HealText<localizes>:message = "Heal"
    CancelText<localizes>:message = "Cancel"

    # Players with the menu open
    var Viewers:[]player = array{}

    OnBegin<override>()<suspends>:void =
        OpenButton.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Player := player[Agent]
            not Viewers.Find[Player]
            PlayerUI := GetPlayerUI[Player]
        then:
            spawn{ShowMenu(Player, PlayerUI)}

    ShowMenu(Player:player, PlayerUI:player_ui)<suspends>:void =
        HealButton := button_loud{DefaultText := HealText}
        CancelButton := button_quiet{DefaultText := CancelText}
        Menu := stack_box:
            Orientation := orientation.Vertical
            Slots := array:
                stack_box_slot{Widget := HealButton}
                stack_box_slot{Widget := CancelButton}
        Root := PlaceAtCenter(Menu)

        set Viewers += array{Player}
        PlayerUI.AddWidget(Root, player_ui_slot{ZOrder := 100, InputMode := ui_input_mode.All})
        defer:
            PlayerUI.RemoveWidget(Root)
            set Viewers = Viewers.RemoveAllElements(Player)

        # Waits a frame for the menu to appear, then selects the first button
        Sleep(0.0)
        PlayerUI.SetFocus(HealButton)

        race:
            block:
                HealButton.OnClick().Await()
                Healer.Pickup(Player)
            block:
                CancelButton.OnClick().Await()
            # Also cleans up for a player who quits with the menu open
            WaitUntilLeft(Player)

    WaitUntilLeft(Player:player)<suspends>:void =
        loop:
            Sleep(1.0)
            if (not GetPlayspace().GetPlayers().Find[Player]):
                break

    PlaceAtCenter(Content:widget):canvas =
        Center := vector2{X := 0.5, Y := 0.5}
        canvas:
            Slots := array:
                canvas_slot:
                    Anchors := anchors{Minimum := Center, Maximum := Center}
                    Alignment := Center
                    SizeToContent := true
                    Widget := Content
```

For a screen the player operates, pass a [player_ui_slot](../player_ui_slot/README.md) as the second argument. With `InputMode` set to `ui_input_mode.All`, the menu receives input and the character does not move. For something only displayed, such as a score, `AddWidget(Root)` is enough. A larger `ZOrder` is in front.

Closing is in a `defer`. A menu left holding the input would leave that player unable to do anything, so make sure it is removed however the function ends. `Viewers` prevents a second menu when the button is pressed again while one is open.

## Behavior and notes
### Pass the same widget to remove it
Give `RemoveWidget` the same widget you gave `AddWidget`; in the example, the outermost `Root`. An inner button, or a new widget built the same way, removes nothing. No error appears, so keep the widget you added in a variable.

A removed widget keeps its contents and can be shown again with `AddWidget`.

### SetFocus for controllers
With a controller, a menu cannot be operated unless a button is selected. Pass `SetFocus` a button inside the menu, not the `canvas` or `stack_box`. A widget that cannot be selected is ignored without an error.

Collapsing the selected button leaves nothing selected, and the menu stops responding. Call `SetFocus` on a button that remains before hiding it ([controller navigation](../../../uefn/03_UI_Presentation/GamepadFocusNavigation.md)).

## Declaration
```verse
# The main interface for adding and removing `widget`s to a player's UI.
player_ui<native><public> := class<final><epic_internal>:
    # Adds `Widget` to this `player_ui` using default `player_ui_slot` configuration options.
    AddWidget<native><public>(Widget:widget):void

    # Adds `Widget` to this `player_ui` using `Slot` for configuration options.
    AddWidget<native><public>(Widget:widget, Slot:player_ui_slot):void

    # Removes `Widget` from this `player_ui`.
    RemoveWidget<native><public>(Widget:widget):void

    # Sets the user's focus on this `Widget`. The target `Widget`must be focusable, otherwise this has no effect.
    # If `SetFocus` is called before `AddWidget`, the `widget` will be focused after `AddWidget` is called,
    # unless a SetFocus is called on a different `widget` by the time `AddWidget` is called.
    SetFocus<native><public>(Widget:widget):void
```

## Functions
| Function | Description |
| --- | --- |
| `AddWidget` | Shows a widget. A `player_ui_slot` sets its order and input handling. |
| `RemoveWidget` | Removes a widget from the screen. |
| `SetFocus` | Sets the widget selected for the controller. Called before `AddWidget`, it takes effect when the widget is added. |

## Related
- [player_ui_slot](../player_ui_slot/README.md)
- [From showing UI to cleaning it up](../../../uefn/03_UI_Presentation/PlayerWidgetLifecycle.md)
- [Choice menu sample](../../../uefn/06_Samples/ChoiceMenu.md)
