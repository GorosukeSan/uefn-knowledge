# Show the current objective in one line and move on when it is done

> Summary: Use this to show objectives such as "Find the key" and "Open the door" on every screen, one at a time and in order. Objectives are listed in an array.
> Applies to: UEFN v44.10

## Problem / Background
Awaiting each objective's trigger in turn looks sufficient, but a trigger that fires while nobody is awaiting it is lost, and the list gets stuck. Players who join midway also need to see the current objective.

## Solution
### Sample
(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Playspaces }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

DefaultObjectiveText<localizes>:message = "Find the key"

# Settings for one objective
objective_step := class<concrete>:
    @editable
    Text:message = DefaultObjectiveText

    # Completed when this fires
    @editable
    DoneTrigger:trigger_device = trigger_device{}

# The widgets of one player
objective_view := class:
    Label:text_block
    Root:canvas

# Remembers which objective a trigger belongs to
objective_listener := class:
    Owner:objective_hud_device
    Index:int

    OnTriggered(MaybeAgent:?agent):void =
        Owner.Complete(Index)

# Shows the current objective in one line and moves on when done. Progress is shared
objective_hud_device := class(creative_device):

    @editable
    Objectives:[]objective_step = array{}

    # How long "Done!" stays
    @editable
    DoneSeconds:float = 1.5

    ScreenLeft:float = 40.0
    ScreenTop:float = 220.0

    HeaderText<localizes>:message = "Objective"
    DoneText<localizes>:message = "Done!"

    CompletedSignal:event() = event(){}

    # The text on screen. Empty when there is nothing to show
    var CurrentText:?message = false
    var Completed:[int]logic = map{}
    var Views:[player]objective_view = map{}
    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array:
            GetPlayspace().PlayerAddedEvent().Subscribe(OnPlayerAdded)
            GetPlayspace().PlayerRemovedEvent().Subscribe(OnPlayerRemoved)
        for (Index -> Objective : Objectives):
            Listener := objective_listener{Owner := Self, Index := Index}
            set Subscriptions += array{Objective.DoneTrigger.TriggeredEvent.Subscribe(Listener.OnTriggered)}
        for (Index -> Objective : Objectives):
            ShowAll(Objective.Text)
            WaitUntilCompleted(Index)
            ShowAll(DoneText)
            Sleep(DoneSeconds)
        CloseAll()

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        CloseAll()
        set Completed = map{}

    # Record the completion, then wake the waiting flow
    Complete<public>(Index:int):void =
        if (set Completed[Index] = true) {}
        CompletedSignal.Signal()

    # Returns without waiting if the objective is already completed
    WaitUntilCompleted(Index:int)<suspends>:void =
        loop:
            if (Completed[Index]?):
                break
            CompletedSignal.Await()

    ShowAll(Text:message):void =
        set CurrentText = option{Text}
        for (Player : GetPlayspace().GetPlayers()):
            Show(Player, Text)

    # Create the widget if the player has none, then change the text
    Show(Player:player, Text:message):void =
        if (not Views[Player], PlayerUI := GetPlayerUI[Player]):
            NewView := MakeView()
            PlayerUI.AddWidget(NewView.Root)
            if (set Views[Player] = NewView) {}
        if (View := Views[Player]):
            View.Label.SetText(Text)

    CloseAll():void =
        set CurrentText = false
        for (Player -> View : Views, PlayerUI := GetPlayerUI[Player]):
            PlayerUI.RemoveWidget(View.Root)
        set Views = map{}

    # Show the current text to late joiners too
    OnPlayerAdded(Player:player):void =
        if (Text := CurrentText?):
            Show(Player, Text)

    OnPlayerRemoved(Player:player):void =
        # Do not clean up if this person is still here
        if (GetPlayspace().GetPlayers().Find[Player]):
            return
        var Kept:[player]objective_view = map{}
        for (Key -> Value : Views, Key <> Player):
            if (set Kept[Key] = Value) {}
        set Views = Kept

    # Upper left, with the header and the objective side by side
    MakeView():objective_view =
        Label := text_block:
            DefaultTextColor := NamedColors.White
            DefaultTextSize := 28.0
        Root := canvas:
            Slots := array:
                canvas_slot:
                    Anchors := anchors{Minimum := vector2{X := 0.0, Y := 0.0}, Maximum := vector2{X := 0.0, Y := 0.0}}
                    Offsets := margin{Left := ScreenLeft, Top := ScreenTop}
                    SizeToContent := true
                    Widget := overlay:
                        Slots := array:
                            overlay_slot:
                                HorizontalAlignment := horizontal_alignment.Fill
                                VerticalAlignment := vertical_alignment.Fill
                                Widget := color_block{DefaultColor := NamedColors.Black, DefaultOpacity := 0.6}
                            overlay_slot:
                                Padding := margin{Left := 20.0, Top := 10.0, Right := 20.0, Bottom := 10.0}
                                Widget := stack_box:
                                    Orientation := orientation.Horizontal
                                    Slots := array:
                                        stack_box_slot:
                                            HorizontalAlignment := horizontal_alignment.Left
                                            VerticalAlignment := vertical_alignment.Center
                                            Padding := margin{Right := 16.0}
                                            Widget := text_block:
                                                DefaultText := HeaderText
                                                DefaultTextColor := NamedColors.Gold
                                                DefaultTextSize := 22.0
                                        stack_box_slot:
                                            HorizontalAlignment := horizontal_alignment.Left
                                            VerticalAlignment := vertical_alignment.Center
                                            Widget := Label
        objective_view{Label := Label, Root := Root}
```

### How it flows
1. Subscribe to join, leave, and the trigger of every objective.
2. From the start of `Objectives`, show the text to everyone and wait until that objective is completed.
3. When a trigger fires, `Complete` records it and wakes the waiting flow.
4. Show "Done!" for `DoneSeconds`, then go on to the next objective.
5. After the last one, remove the widgets.

The single `for` in `OnBegin` holds the progress. There is no "current index" variable to forget to advance, and adding an objective only means adding an array element.

For a notice that is over once it has been seen, use [ToastQueue](ToastQueue.md). This sample is for text that stays until the task is done.

### Explanation
#### Pair each text with its trigger
```verse
objective_step := class<concrete>:
    @editable
    Text:message = DefaultObjectiveText

    # Completed when this fires
    @editable
    DoneTrigger:trigger_device = trigger_device{}
```
"What to show" and "what ends it" always belong together, so they form one `class<concrete>` listed in an array. The text is a `message` and goes straight to `SetText` ([LocalizedMessages](../01_VerseLanguage/LocalizedMessages.md)).

Taking a key, opening a door and clearing enemies all end differently. If each of them fires a trigger at the end, the code here stays the same for all.

#### Record the completion, then signal
```verse
    Complete<public>(Index:int):void =
        if (set Completed[Index] = true) {}
        CompletedSignal.Signal()
```
With only `DoneTrigger.TriggeredEvent.Await()` in sequence, a trigger that fires while "Done!" is showing has nobody awaiting it and is lost. That objective would never end ([EventAndTaskSemantics](../01_VerseLanguage/EventAndTaskSemantics.md)).

So every trigger is subscribed from the start and its firing is kept in `Completed`. The event is only used to say "something changed".

#### Look at the record before waiting
```verse
        loop:
            if (Completed[Index]?):
                break
            CompletedSignal.Await()
```
The record is checked first, so an objective that is already completed ends without waiting. If another objective's trigger wakes this loop, its own entry is still missing and it waits again.

`Completed[Index]?` fails both when there is no entry and when the value is `false`. `Completed[Index]` alone would only test whether the key exists ([map](../../verse-language/map.md)).

#### Let the receiver remember which trigger it was
```verse
objective_listener := class:
    Owner:objective_hud_device
    Index:int
```
`TriggeredEvent` only passes who fired it (`?agent`). One object per objective, each holding its index, tells you which objective it was. It is the same shape as the buttons in [VoteSelect](VoteSelect.md).

Progress is shared by everyone, so who fired it is ignored. A trigger fired by another device, with an empty `agent`, completes the objective just the same.

#### Keep the current text so late joiners get it too
```verse
    OnPlayerAdded(Player:player):void =
        if (Text := CurrentText?):
            Show(Player, Text)
```
`ShowAll` stores the text in `CurrentText` before showing it to everyone, and a late joiner is shown the same text. Someone who joins during "Done!" sees "Done!" and then changes together with everyone else.

After the last objective `CurrentText` is empty, so later joiners see nothing. No separate "finished" flag is needed.

#### Create the widget if missing, then only change the text
```verse
        if (not Views[Player], PlayerUI := GetPlayerUI[Player]):
            NewView := MakeView()
            PlayerUI.AddWidget(NewView.Root)
            if (set Views[Player] = NewView) {}
        if (View := Views[Player]):
            View.Label.SetText(Text)
```
The first `if` creates a widget only when there is none and the player's UI is available. The second sets the text the same way for new and existing widgets. Joining them with `else` would need another line to set the text on a new one.

A player whose `GetPlayerUI` failed right after joining comes through here again at the next text change and gets the widget then.

The key is `player`, so it still matches after a respawn gives the player a new body.

#### Empty the record at the end
`OnEnd` cancels the subscriptions, removes the widgets and empties `Completed`. When a game ends and starts again, `OnBegin` of a device can run a second time (section 9-4 of [EffectSpecifiersAndNoRollback](../01_VerseLanguage/EffectSpecifiersAndNoRollback.md)), and an old record would make it skip objectives that were finished before.

### How to place it
1. Place an `objective_hud_device` in the level.
2. Place one trigger per objective and wire your mechanism so that it fires on completion.
3. Add the texts and triggers to `Objectives` in the order you want.
4. Set `DoneSeconds` to how long "Done!" stays.

### Variations
#### Complete after three triggers
```verse
# Add to objective_step
    @editable
    RequiredCount:int = 1
```
```verse
# Replace objective_listener
objective_listener := class:
    Owner:objective_hud_device
    Index:int
    RequiredCount:int
    var Count:int = 0

    OnTriggered(MaybeAgent:?agent):void =
        set Count += 1
        if (Count >= RequiredCount):
            Owner.Complete(Index)
```
Add `RequiredCount := Objective.RequiredCount` where `OnBegin` creates the `objective_listener`. Firing more often than required only writes the same record again.

#### Ignore completions that come too early
```verse
# In OnBegin, before ShowAll(Objective.Text)
            if (set Completed[Index] = false) {}
```
The record is cleared just before the objective appears, so only triggers after that count. With a mechanism that fires only once, an early trigger would leave the list stuck, so use this with mechanisms that can fire again.

#### Open a door when everything is done
```verse
# Add below Objectives
    @editable
    FinishTrigger:trigger_device = trigger_device{}
```
```verse
# At the end of OnBegin, after CloseAll()
        FinishTrigger.Trigger()
```
Wire the door or other mechanism to `FinishTrigger`.

## Anti-patterns
- Leaving a `DoneTrigger` unset. That objective never completes and nothing after it appears.
- Writing long objectives. The text stays on one line without wrapping, so the box just grows sideways, and some translations are longer than the original.
- Letting it overlap other HUD parts. It uses the upper left; adjust `ScreenLeft` and `ScreenTop` if needed ([WidgetLayeringAndVisibility](../03_UI_Presentation/WidgetLayeringAndVisibility.md)).
- Using it for per-player objectives. Progress is shared here; for separate progress, keep it in a map keyed by `player` instead.

## Related
- [Show notifications one at a time](ToastQueue.md)
- [A door that opens when switches are pressed in order](SwitchSequence.md)
- [UI text localization](../03_UI_Presentation/UITextLocalization.md)
