# Show notifications one at a time

> Summary: For when notifications arrive together and overlap. They are queued in order and each is shown for a set time.
> Applies to: UEFN v44.10

## Problem / Background
Adding a widget per notification stacks them on top of each other. They need a per-player queue with a limit and cleanup.

## Solution
### Sample
(type-checked, v44.10)
```verse
using { /Fortnite.com/Playspaces }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# One player's queue
toast_queue_state := class:
    CloseEvent:event() = event(){}
    var Pending:[]message = array{}
    var Running:logic = false

# Shows notifications one at a time, in order
toast_queue_component<public> := class<final_super>(component):

    @editable
    ShowSeconds<public>:float = 2.5

    # When too many pile up, drop the oldest
    @editable
    MaxPending<public>:int = 5

    GapSeconds:float = 0.3
    ScreenMargin:float = 180.0

    WelcomeText<localizes>:message = "Welcome"
    GoalText<localizes>:message = "Collect three flags"

    var States:[player]toast_queue_state = map{}
    var Subscriptions:[]cancelable = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            set Subscriptions = array:
                Playspace.PlayerAddedEvent().Subscribe(OnPlayerAdded)
                Playspace.PlayerRemovedEvent().Subscribe(OnPlayerRemoved)
            for (Player : Playspace.GetPlayers()):
                OnPlayerAdded(Player)

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        for (State : States):
            State.CloseEvent.Signal()
        set States = map{}
        (super:)OnEndSimulation()

    # Add a notification to the back of the queue
    Push<public>(Player:player, Text:message):void =
        if (Player.IsActive[], State := GetState[Player]):
            set State.Pending += array{Text}
            Extra := State.Pending.Length - MaxPending
            if (Extra > 0, Kept := State.Pending.Slice[Extra]):
                set State.Pending = Kept
            if (not State.Running?):
                set State.Running = true
                spawn{Drain(Player, State)}

    OnPlayerAdded(Player:player):void =
        # Show once, even if the same player is reported twice
        if (not States[Player]):
            Push(Player, WelcomeText)
            Push(Player, GoalText)

    OnPlayerRemoved(Player:player):void =
        if (State := States[Player]):
            State.CloseEvent.Signal()
        var NewStates:[player]toast_queue_state = map{}
        for (Key -> Value : States, Key <> Player):
            if (set NewStates[Key] = Value) {}
        set States = NewStates

    GetState(Player:player)<decides><transacts>:toast_queue_state =
        if (not States[Player]):
            set States[Player] = toast_queue_state{}
        States[Player]

    Drain(Player:player, State:toast_queue_state)<suspends>:void =
        defer:
            set State.Running = false
        ShowPending(Player, State)

    # Shows notices until the queue is empty or the close signal comes
    ShowPending(Player:player, State:toast_queue_state)<suspends>:void =
        race:
            State.CloseEvent.Await()
            loop:
                if (Text := State.Pending[0], Rest := State.Pending.Slice[1]):
                    set State.Pending = Rest
                    ShowOne(Player, Text)
                    Sleep(GapSeconds)
                else:
                    break

    ShowOne(Player:player, Text:message)<suspends>:void =
        if (PlayerUI := GetPlayerUI[Player]):
            Root := MakeToast(Text)
            PlayerUI.AddWidget(Root)
            # Leave nothing on screen even if cancelled midway
            defer:
                PlayerUI.RemoveWidget(Root)
            Sleep(ShowSeconds)

    MakeToast(Text:message):canvas =
        canvas:
            Slots := array:
                canvas_slot:
                    Anchors := anchors{Minimum := vector2{X := 0.5, Y := 0.0}, Maximum := vector2{X := 0.5, Y := 0.0}}
                    Alignment := vector2{X := 0.5, Y := 0.0}
                    Offsets := margin{Top := ScreenMargin}
                    SizeToContent := true
                    Widget := overlay:
                        Slots := array:
                            overlay_slot:
                                HorizontalAlignment := horizontal_alignment.Fill
                                VerticalAlignment := vertical_alignment.Fill
                                Widget := color_block{DefaultColor := NamedColors.Black, DefaultOpacity := 0.7}
                            overlay_slot:
                                Padding := margin{Left := 32.0, Top := 12.0, Right := 32.0, Bottom := 12.0}
                                Widget := text_block:
                                    DefaultText := Text
                                    DefaultTextColor := NamedColors.White
                                    DefaultTextSize := 28.0
```

### How it flows
1. When a player is picked up, `Push` adds notices to that player's queue.
2. If nothing is displaying, exactly one `Drain` is spawned.
3. `ShowPending`, called by `Drain`, takes the head, shows it, and ends when the queue is empty.
4. A leaver's task is stopped with `CloseEvent` and removed from the map.

Callers only add; only `Drain` knows the order and the gap. However many places call it, there is one display task per player, so notices never overlap.

### Explanation
#### Hold the queue in a per-player class
```verse
# fragment
toast_queue_state := class:
    CloseEvent:event() = event(){}
    var Pending:[]message = array{}
    var Running:logic = false
```
`Push` and `Drain` read and write the same queue at different times. A class is a reference, so what `Push` adds later is visible through the `State` that `Drain` holds. A copied value would never reach the running task ([class](../../verse-language/class.md)).

The queue, the running mark and the stop signal share a lifetime, so they are bundled.

#### Put "create if missing" in a decides function
```verse
# fragment
    GetState(Player:player)<decides><transacts>:toast_queue_state =
        if (not States[Player]):
            set States[Player] = toast_queue_state{}
        States[Player]
```
In `Push`, the order `Player.IsActive[], State := GetState[Player]` avoids creating state for someone who left: if `IsActive[]` fails, `GetState` is never called. The `set` requires `<transacts>`, and if the calling condition fails, what was created is rolled back ([decides](../../verse-language/decides.md)).

#### Raise the mark before spawning
```verse
# fragment
            if (not State.Running?):
                set State.Running = true
                spawn{Drain(Player, State)}
```
A spawned task runs at once up to its first wait. `Drain` normally waits at least once, but with `MaxPending` at 0 it finishes without waiting. In that case, a mark set afterwards would go up after the `defer` had lowered it, and that player's notices would never start again. Setting it first does not depend on what `Drain` does. `Drain`'s `defer` lowers it, whether it ran dry or was stopped ([spawn](../../verse-language/spawn.md)).

#### Drop the oldest when over the limit
```verse
# fragment
            Extra := State.Pending.Length - MaxPending
            if (Extra > 0, Kept := State.Pending.Slice[Extra]):
                set State.Pending = Kept
```
The excess is cut after adding, so the newest notices remain. `Slice[]` can fail, so it shares the condition with the overflow check. The notice now on screen has already left the queue and is not affected.

#### Take out, then show; break when empty
```verse
# fragment
                if (Text := State.Pending[0], Rest := State.Pending.Slice[1]):
                    set State.Pending = Rest
                    ShowOne(Player, Text)
                    Sleep(GapSeconds)
                else:
                    break
```
Getting the head is the test for "more to show". Waiting cannot go in a condition, so the condition takes the item and the body shows it. A `Push` that arrives during the wait is read on the next round.

#### Leave no window behind when stopped
`ShowPending` races `State.CloseEvent.Await()` against the display loop. If the leave or end signal comes first, the loop is cancelled even in the middle of a `Sleep`, and the `defer` in `ShowOne` removes the widget ([race](../../verse-language/race.md), [defer](../../verse-language/defer.md)).

The `race` is kept apart from `Drain` because, in sessions that do not use the Verse VM, a `defer` does not run if the task is stopped while waiting in a `race` in the same function (section 4 of [DeferCleanup](../01_VerseLanguage/DeferCleanup.md)).

Removing `State` from the map does not end the running task, which keeps its own reference. That is why `Signal` comes before removal.

#### Stop double join notices by checking the state
```verse
# fragment
        if (not States[Player]):
            Push(Player, WelcomeText)
            Push(Player, GoalText)
```
The join event has been seen arriving twice for the same player ([effect specifiers and no_rollback](../01_VerseLanguage/EffectSpecifiersAndNoRollback.md)). The first `Push` creates the state, so the second time does not pass. `Push` is in the body, not the condition, because a function with no effect specifier cannot be called in a failure context (V3512, [failure](../../verse-language/failure.md)).

### How to place it
1. Create an entity and add `toast_queue_component`.
2. Set `ShowSeconds` (time per notification) and `MaxPending` (queue limit).
3. Call `Push(Player, Text)` from wherever a notification is needed.

### Variations
#### Push from another component
```verse
# fragment: call from another component on the same entity
    ItemText<localizes>:message = "You got an item"

    NotifyPickup(Player:player):void =
        if (Toasts := Entity.GetComponent[toast_queue_component]):
            Toasts.Push(Player, ItemText)
```
If the queue lives on another entity, change how you look it up.

#### Discard the queued notifications
```verse
# fragment: add to the class; the one on screen still finishes
    Clear<public>(Player:player):void =
        if (State := States[Player]):
            set State.Pending = array{}
```
Call it when old notices stop mattering, such as at a round change.

## Anti-patterns
It takes a `message`, so declare texts with `<localizes>` ([UI text localization](../03_UI_Presentation/UITextLocalization.md)).

If an important notice must not be dropped as old, give it a separate queue or display.

The sample pushes two notices to each player who joins. Change `OnPlayerAdded` for real use.

## Related
- [Subscription lifecycle](../01_VerseLanguage/SubscriptionLifecycle.md)
- [Score display](ScoreHud.md)
