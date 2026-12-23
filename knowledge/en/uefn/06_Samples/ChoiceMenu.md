# Show a choice menu and receive the result

> Summary: For yes/no questions, picking a destination and the like. The picked index arrives through an event.
> Applies to: UEFN v44.10

## Problem / Background
The number of buttons is only known at run time, so each click has to be mapped back to its index, and the menu has to be cleaned up however it ends.

## Solution
### Sample
(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

DefaultChoiceLabel<localizes>:message = "Option"

# One choice
menu_choice := class<concrete>:
    @editable
    Label:message = DefaultChoiceLabel

# Remembers which button is which and reports the click
menu_click_relay := class:
    Index:int
    Picked:event(int)

    OnClicked(Message:widget_message):void =
        Picked.Signal(Index)

# Using the button device opens the choice menu
choice_menu_device := class(creative_device):

    @editable
    OpenButton:button_device = button_device{}

    @editable
    Choices:[]menu_choice = array{}

    TitleText<localizes>:message = "Which one?"

    ChosenSignal:event(tuple(player, int)) = event(tuple(player, int)){}

    # Closes every open menu when the device ends
    CloseEvent:event() = event(){}

    var Opened:[player]logic = map{}
    var Subscriptions:[]cancelable = array{}

    # Signals who picked which index (starting at 0)
    ChosenEvent<public>():listenable(tuple(player, int)) =
        ChosenSignal

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array:
            OpenButton.InteractedWithEvent.Subscribe(OnInteracted)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        CloseEvent.Signal()

    OnInteracted(Agent:agent):void =
        if (Player := player[Agent], not Opened[Player]?, set Opened[Player] = true):
            spawn{Run(Player)}

    Run(Player:player)<suspends>:void =
        defer:
            Forget(Player)
        Answer := Ask(Player)
        if (Index := Answer?):
            ChosenSignal.Signal(Player, Index)

    # Returns the picked index, or false if the player left or the device ended first
    Ask(Player:player)<suspends>:?int =
        var Result:?int = false
        if (PlayerUI := GetPlayerUI[Player], Choices.Length > 0):
            Picked := event(int){}
            Buttons := for (Choice : Choices):
                button_loud{DefaultText := Choice.Label}
            var Clicks:[]cancelable = array{}
            for (Index -> Button : Buttons):
                Relay := menu_click_relay{Index := Index, Picked := Picked}
                set Clicks += array{Button.OnClick().Subscribe(Relay.OnClicked)}
            Root := MakeMenu(Buttons)
            PlayerUI.AddWidget(Root, player_ui_slot{InputMode := ui_input_mode.All})
            defer:
                PlayerUI.RemoveWidget(Root)
                for (Click : Clicks):
                    Click.Cancel()
            set Result = AwaitPick(Player, PlayerUI, Buttons, Picked)
        Result

    # Waits until a button is picked, the player leaves, or the device ends
    AwaitPick(Player:player, PlayerUI:player_ui, Buttons:[]button_loud, Picked:event(int))<suspends>:?int =
        var Result:?int = false
        race:
            block:
                Sleep(0.0)
                if (First := Buttons[0]):
                    PlayerUI.SetFocus(First)
                Index := Picked.Await()
                set Result = option{Index}
            WaitUntilLeft(Player)
            CloseEvent.Await()
        Result

    # Clear the "open" mark
    Forget(Player:player):void =
        var NewOpened:[player]logic = map{}
        for (Key -> Value : Opened, Key <> Player):
            if (set NewOpened[Key] = Value) {}
        set Opened = NewOpened

    WaitUntilLeft(Player:player)<suspends>:void =
        loop:
            Left := GetPlayspace().PlayerRemovedEvent().Await()
            if (Left = Player):
                break

    # Title and buttons stacked in the center of the screen
    MakeMenu(Buttons:[]button_loud):canvas =
        Title := text_block:
            DefaultText := TitleText
            DefaultTextColor := NamedColors.White
            DefaultTextSize := 36.0
            DefaultJustification := text_justification.Center
        TitleRow := stack_box_slot:
            HorizontalAlignment := horizontal_alignment.Fill
            Widget := Title
        ButtonRows := for (Button : Buttons):
            stack_box_slot:
                HorizontalAlignment := horizontal_alignment.Fill
                Padding := margin{Top := 16.0}
                Widget := Button
        canvas:
            Slots := array:
                canvas_slot:
                    Anchors := anchors{Minimum := vector2{X := 0.5, Y := 0.5}, Maximum := vector2{X := 0.5, Y := 0.5}}
                    Alignment := vector2{X := 0.5, Y := 0.5}
                    SizeToContent := true
                    Widget := overlay:
                        Slots := array:
                            overlay_slot:
                                HorizontalAlignment := horizontal_alignment.Fill
                                VerticalAlignment := vertical_alignment.Fill
                                Widget := color_block{DefaultColor := NamedColors.Black, DefaultOpacity := 0.8}
                            overlay_slot:
                                Padding := margin{Left := 48.0, Top := 32.0, Right := 48.0, Bottom := 32.0}
                                Widget := stack_box:
                                    Orientation := orientation.Vertical
                                    Slots := array{TitleRow} + ButtonRows
```

### How it flows
1. When the button device is used, `spawn` `Run` for a player with no menu open.
2. `Ask` makes one button per entry in `Choices` and subscribes a receiver that knows its number.
3. It waits for a click, the player leaving, or the device ending, and returns `?int`.
4. With a number, `Run` announces it through `ChosenSignal`.

`Ask` ("ask and return the answer") is separate from `Run` ("what to do with it"). All screen cleanup finishes inside `Ask`, so whoever uses the result never thinks about the window.

### Explanation
#### Make a receiver that gives each button a number
```verse
# fragment
menu_click_relay := class:
    Index:int
    Picked:event(int)

    OnClicked(Message:widget_message):void =
        Picked.Signal(Index)
```
`OnClick` passes a `widget_message`, which does not say which button it was. The number of buttons is known only at run time, so one object holding its index is made per button and its method subscribed. Capturing the index with a lambda or nested function is not available as of v44.10 ([subscription lifetime](../01_VerseLanguage/SubscriptionLifecycle.md)).

All receivers feed the same `Picked`, so there is a single place to wait.

#### Build the array with for, then subscribe
```verse
# fragment
            Buttons := for (Choice : Choices):
                button_loud{DefaultText := Choice.Label}
```
A `for` returns an array of the body values, so the list of choices becomes the list of buttons ([for](../../verse-language/for.md)). The next `for` walks them with their indices, subscribes, and collects the `cancelable` values. The order is the same, so the index is the chosen number.

#### Return the answer as ?int
```verse
# fragment
    Ask(Player:player)<suspends>:?int =
        var Result:?int = false
```
"Nothing chosen" is possible, but a function that waits cannot be `<decides>` (V3656). So it is expressed as an option instead of a failure, and the caller receives it with `if (Index := Answer?):` ([decides](../../verse-language/decides.md)).

Only the branch where a button was picked writes `Result`. If either of the other two finishes first, `false` is returned.

#### Put the cleanup in a defer right after adding
```verse
# fragment
            defer:
                PlayerUI.RemoveWidget(Root)
                for (Click : Clicks):
                    Click.Cancel()
```
A `defer` runs when its block is left. This one is inside the `if`, so the window and subscriptions are gone before `Result` is returned. By the time a receiver of `ChosenSignal` acts, the menu is no longer there ([defer](../../verse-language/defer.md)).

The `defer` for the "open" mark is at the top of `Run` and clears it after the announcement.

#### One update before waiting
```verse
# fragment
                Sleep(0.0)
                if (First := Buttons[0]):
                    PlayerUI.SetFocus(First)
                Index := Picked.Await()
```
Focus is applied after the next update rather than right after adding. `Choices.Length > 0` was already checked, but indexing an array can fail, so it still needs `if`.

A `Signal` is not stored, so one that fires before `Picked.Await()` is reached is not received. Do not add any more waiting before the `Await` ([events and tasks](../01_VerseLanguage/EventAndTaskSemantics.md)).

#### List the three reasons to close
The `race` in `AwaitPick` holds the button wait, the player leaving, and `CloseEvent`. When one finishes the rest are cancelled ([race](../../verse-language/race.md)). A spawned `Run` does not stop when subscriptions are cancelled, so without `CloseEvent.Signal()` in `OnEnd` the menu would stay open.

The `race` is not written directly in `Ask` because, in sessions that do not use the Verse VM, a `defer` does not run if the task is stopped while waiting in a `race` in the same function (section 4 of [DeferCleanup](../01_VerseLanguage/DeferCleanup.md)).

The guard against a second menu is the same "check and mark in one `if`" as in the [dialog window](DialogBox.md).

#### Expose a listenable
```verse
# fragment
    ChosenEvent<public>():listenable(tuple(player, int)) =
        ChosenSignal
```
Who picked which number goes out as a tuple, and outside code cannot `Signal` it.

### How to place it
1. Place a button_device and a `choice_menu_device`.
2. Set `OpenButton` to the button_device.
3. Add elements to `Choices` and fill in each `Label`.
4. Receive `ChosenEvent` where the result is used.

### Variations
#### Receive the result in another device
```verse
# fragment: another creative_device; set Menu to the choice_menu_device in the level
    @editable
    Menu:choice_menu_device = choice_menu_device{}

    OnBegin<override>()<suspends>:void =
        loop:
            Chosen := Menu.ChosenEvent().Await()
            if (Chosen(1) = 0):
                Print("first choice")
```
`Chosen(0)` is the player and `Chosen(1)` is the zero-based index. If you wait here, for example with `Sleep`, picks made in the meantime are missed; move slow work into a `spawn`.

#### Close when time runs out
```verse
# fragment: replace the race in AwaitPick; after 15 seconds it closes with false
        race:
            block:
                Sleep(0.0)
                if (First := Buttons[0]):
                    PlayerUI.SetFocus(First)
                Index := Picked.Await()
                set Result = option{Index}
            WaitUntilLeft(Player)
            CloseEvent.Await()
            Sleep(15.0)
```
Useful where one player should not hold everyone up, such as a vote.

## Anti-patterns
There is no button to close without choosing. Add a "Cancel" choice if needed.

Many choices run off the screen. Keep it to a few, or split into pages.

For gamepad setup, see [Gamepad focus navigation](../03_UI_Presentation/GamepadFocusNavigation.md).

## Related
- [Menu input mapping](../03_UI_Presentation/MenuInputMapping.md)
- [Dialog window](DialogBox.md)
