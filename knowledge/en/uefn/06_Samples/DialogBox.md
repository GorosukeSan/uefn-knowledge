# A dialog window you advance with Next

> Summary: For letting a guide talk, or explaining controls, over several pages. Using a button device opens it and it closes after the last page.
> Applies to: UEFN v44.10

## Problem / Background
A dialog has to show pages in order, take input while open, and always close, including when the player leaves midway.

## Solution
### Sample
(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

DefaultDialogLine<localizes>:message = "Welcome. Watch your step from here on."

# One page of the conversation
dialog_line := class<concrete>:
    @editable
    Text:message = DefaultDialogLine

# Using the button device opens the dialog window
dialog_box_device := class(creative_device):

    @editable
    TalkButton:button_device = button_device{}

    @editable
    Lines:[]dialog_line = array{}

    WindowWidth:float = 900.0
    WindowHeight:float = 260.0
    ScreenMargin:float = 120.0

    NextText<localizes>:message = "Next"

    # Closes every open window when the device ends
    CloseEvent:event() = event(){}

    var Talking:[player]logic = map{}
    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array:
            TalkButton.InteractedWithEvent.Subscribe(OnInteracted)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        CloseEvent.Signal()

    OnInteracted(Agent:agent):void =
        # While one is open, do not open a second one
        if (Player := player[Agent], not Talking[Player]?, set Talking[Player] = true):
            spawn{Talk(Player)}

    Talk(Player:player)<suspends>:void =
        defer:
            Forget(Player)
        if (PlayerUI := GetPlayerUI[Player], Lines.Length > 0):
            Body := text_block:
                DefaultTextColor := NamedColors.White
                DefaultTextSize := 28.0
                AutoWrap := true
            NextButton := button_loud{DefaultText := NextText}
            Window := MakeWindow(Body, NextButton)
            PlayerUI.AddWidget(Window, player_ui_slot{InputMode := ui_input_mode.All})
            defer:
                PlayerUI.RemoveWidget(Window)
            WaitForClose(Player, PlayerUI, Body, NextButton)

    # Waits until the lines are read, the player leaves, or the device ends
    WaitForClose(Player:player, PlayerUI:player_ui, Body:text_block, NextButton:button_loud)<suspends>:void =
        race:
            block:
                Sleep(0.0)
                PlayerUI.SetFocus(NextButton)
                ShowLines(Body, NextButton)
            WaitUntilLeft(Player)
            CloseEvent.Await()

    ShowLines(Body:text_block, NextButton:button_loud)<suspends>:void =
        for (Line : Lines):
            Body.SetText(Line.Text)
            NextButton.OnClick().Await()

    # Clear the "open" mark
    Forget(Player:player):void =
        var NewTalking:[player]logic = map{}
        for (Key -> Value : Talking, Key <> Player):
            if (set NewTalking[Key] = Value) {}
        set Talking = NewTalking

    WaitUntilLeft(Player:player)<suspends>:void =
        loop:
            Left := GetPlayspace().PlayerRemovedEvent().Await()
            if (Left = Player):
                break

    # Bottom center of the screen: text on top, button at the lower right
    MakeWindow(Body:text_block, NextButton:button_loud):canvas =
        canvas:
            Slots := array:
                canvas_slot:
                    Anchors := anchors{Minimum := vector2{X := 0.5, Y := 1.0}, Maximum := vector2{X := 0.5, Y := 1.0}}
                    Alignment := vector2{X := 0.5, Y := 1.0}
                    Offsets := margin{Top := -ScreenMargin, Right := WindowWidth, Bottom := WindowHeight}
                    SizeToContent := false
                    Widget := overlay:
                        Slots := array:
                            overlay_slot:
                                HorizontalAlignment := horizontal_alignment.Fill
                                VerticalAlignment := vertical_alignment.Fill
                                Widget := color_block{DefaultColor := NamedColors.Black, DefaultOpacity := 0.8}
                            overlay_slot:
                                HorizontalAlignment := horizontal_alignment.Fill
                                VerticalAlignment := vertical_alignment.Fill
                                Padding := margin{Left := 32.0, Top := 24.0, Right := 32.0, Bottom := 24.0}
                                Widget := stack_box:
                                    Orientation := orientation.Vertical
                                    Slots := array:
                                        stack_box_slot:
                                            HorizontalAlignment := horizontal_alignment.Fill
                                            VerticalAlignment := vertical_alignment.Top
                                            Distribution := option{1.0}
                                            Widget := Body
                                        stack_box_slot:
                                            HorizontalAlignment := horizontal_alignment.Right
                                            Widget := NextButton
```

### How it flows
1. When the button device is used, mark a player who has no window open and `spawn` `Talk`.
2. `Talk` builds the window, adds it to the screen and calls `WaitForClose`, where `ShowLines` swaps the text page by page.
3. The `race` ends when reading finishes, the player leaves, or the device ends.
4. On the way out the `defer`s remove the window and clear the mark.

One conversation is one task, so no variable has to remember the current page, and the window is added and removed in the same function, `Talk`.

### Explanation
#### Do "open only if not open" in one condition
```verse
# fragment
        if (Player := player[Agent], not Talking[Player]?, set Talking[Player] = true):
            spawn{Talk(Player)}
```
`Talking[Player]?` also fails when the key is absent, so with `not` only "not open yet" passes. The check and the mark share one condition; if anything fails, no mark is left. Nothing happens in any rejected case, so merging is right.

`spawn` cannot go in a condition (V3512), so it is in the body ([spawn](../../verse-language/spawn.md)).

#### Turn pages by simply waiting inside a for
```verse
# fragment
        for (Line : Lines):
            Body.SetText(Line.Text)
            NextButton.OnClick().Await()
```
A `for` body may call `<suspends>` functions; the condition may not, so the wait is in the body ([for](../../verse-language/for.md)). Unlike a callback that advances an index on each click, it reads top to bottom and cannot run past the last page.

#### Use two levels of defer
```verse
# fragment
        defer:
            Forget(Player)
        if (PlayerUI := GetPlayerUI[Player], Lines.Length > 0):
```
The mark is set before `spawn`, so it has to be cleared even when no UI is available or `Lines` is empty. That is why the `Forget` `defer` is outside the `if`.

The `defer` that removes the window comes right after `AddWidget`. A `defer` is registered only when execution reaches it, so a window that was never added is never removed. The inner block is left first, so the window goes before the mark ([defer](../../verse-language/defer.md)).

#### List the reasons to close in a race
```verse
# fragment
            WaitUntilLeft(Player)
            CloseEvent.Await()
```
Waiting only for the button would leave a task behind when the player leaves mid-way. A `race` is decided by the first branch to finish and cancels the rest, so three endings are just three branches ([race](../../verse-language/race.md)).

The `race` is in `WaitForClose`, not directly in `Talk`. In sessions that do not use the Verse VM, a `defer` does not run if the task is stopped while waiting in a `race` in the same function (section 4 of [DeferCleanup](../01_VerseLanguage/DeferCleanup.md)).

`CloseEvent` is needed because cancelling a subscription does not stop a spawned `Talk`. Signalling it in `OnEnd` ends every open `race`.

#### Keep waiting until the leaver is this player
```verse
# fragment
            Left := GetPlayspace().PlayerRemovedEvent().Await()
            if (Left = Player):
                break
```
The event fires for anyone who leaves, so it is received in a `loop` that exits only for this conversation's player. The `race` then stops the other branches.

#### A window that takes input needs focus and a sure exit
```verse
# fragment
                Sleep(0.0)
                PlayerUI.SetFocus(NextButton)
```
The window is added with `ui_input_mode.All`, so forgetting to close it would keep the player's input. This is where the `defer` above matters.

`SetFocus` is called after the added window has gone through one update ([per-player widget base design](../03_UI_Presentation/PlayerWidgetLifecycle.md)).

### How to place it
1. Place a button_device and a `dialog_box_device`.
2. Set `TalkButton` to the button_device.
3. Add elements to `Lines` and fill in each `Text`.

### Variations
#### Do something when the player finishes reading
```verse
# fragment: add FinishedSignal to the class and replace the race in WaitForClose
    FinishedSignal:event(player) = event(player){}

        race:
            block:
                Sleep(0.0)
                PlayerUI.SetFocus(NextButton)
                ShowLines(Body, NextButton)
                FinishedSignal.Signal(Player)
            WaitUntilLeft(Player)
            CloseEvent.Await()
```
Only players who read to the end are signalled. Nothing fires if they leave midway.

#### Advance even without a click
```verse
# fragment: replace ShowLines; the next page comes after 6 seconds
    ShowLines(Body:text_block, NextButton:button_loud)<suspends>:void =
        for (Line : Lines):
            Body.SetText(Line.Text)
            race:
                block:
                    NextButton.OnClick().Await()
                Sleep(6.0)
```
Whichever comes first, the click or the timer, moves on. Use a longer time for long pages.

## Anti-patterns
Nothing is shown when `Lines` is empty.

To close on respawn or round end too, add a line to the `race` that awaits that event ([Per-player widget base design](../03_UI_Presentation/PlayerWidgetLifecycle.md)).

For gamepad setup, see [Gamepad focus navigation](../03_UI_Presentation/GamepadFocusNavigation.md).

## Related
- [Per-player widget base design](../03_UI_Presentation/PlayerWidgetLifecycle.md)
- [Choice menu](ChoiceMenu.md)
