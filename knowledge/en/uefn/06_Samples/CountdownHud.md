# Show the remaining time at the top of the screen

> Summary: For showing everyone how much time is left. It shows minutes and seconds and turns red near the end.
> Applies to: UEFN v44.10 | Confidence: Unverified (the code is type-checked only; not run in UEFN)

## Problem / Background
A timer drifts if it subtracts one per wait, and rewriting the text on every check is wasted work.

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

# Shows the same remaining time to everyone at the top center
countdown_hud_component<public> := class<final_super>(component):

    @editable
    DurationMinutes<public>:float = 3.0

    # Turns red when this many seconds or fewer remain
    @editable
    WarningSeconds<public>:int = 10

    ScreenMargin:float = 40.0
    TickSeconds:float = 0.1

    ClockText<localizes>(Minutes:int, Seconds:int):message = "{Minutes}:{Seconds}"
    PaddedClockText<localizes>(Minutes:int, Seconds:int):message = "{Minutes}:0{Seconds}"

    FinishedSignal:event() = event(){}

    var Labels:[player]text_block = map{}
    var Roots:[player]canvas = map{}
    var Subscriptions:[]cancelable = array{}

    # Signals when time runs out
    FinishedEvent<public>():listenable(tuple()) =
        FinishedSignal

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            set Subscriptions = array:
                Playspace.PlayerRemovedEvent().Subscribe(OnPlayerRemoved)

    OnSimulate<override>()<suspends>:void =
        EndTime := GetSimulationElapsedTime() + DurationMinutes * 60.0
        var ShownSeconds:int = -1
        loop:
            Remaining := Max(0.0, EndTime - GetSimulationElapsedTime())
            # Round up, so 0.3 seconds left shows as "0:01"
            if (Seconds := Ceil[Remaining]):
                Changed := logic{Seconds <> ShownSeconds}
                set ShownSeconds = Seconds
                Refresh(Seconds, Changed)
                if (Seconds = 0):
                    FinishedSignal.Signal()
                    break
            Sleep(TickSeconds)

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        for (Player -> Root : Roots, PlayerUI := GetPlayerUI[Player]):
            PlayerUI.RemoveWidget(Root)
        set Labels = map{}
        set Roots = map{}
        (super:)OnEndSimulation()

    OnPlayerRemoved(Player:player):void =
        var NewLabels:[player]text_block = map{}
        for (Key -> Value : Labels, Key <> Player):
            if (set NewLabels[Key] = Value) {}
        set Labels = NewLabels
        var NewRoots:[player]canvas = map{}
        for (Key -> Value : Roots, Key <> Player):
            if (set NewRoots[Key] = Value) {}
        set Roots = NewRoots

    # Create it for late joiners; rewrite the text only when the second changes
    Refresh(Seconds:int, Changed:logic):void =
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            for (Player : Playspace.GetPlayers()):
                if (Label := Labels[Player]):
                    if (Changed?):
                        Show(Label, Seconds)
                else:
                    AddLabel(Player, Seconds)

    AddLabel(Player:player, Seconds:int):void =
        if (PlayerUI := GetPlayerUI[Player]):
            Label := text_block:
                DefaultTextSize := 56.0
                DefaultShadowOffset := option{vector2{X := 2.0, Y := 2.0}}
                DefaultShadowOpacity := 1.0
            Show(Label, Seconds)
            Root := canvas:
                Slots := array:
                    canvas_slot:
                        Anchors := anchors{Minimum := vector2{X := 0.5, Y := 0.0}, Maximum := vector2{X := 0.5, Y := 0.0}}
                        Alignment := vector2{X := 0.5, Y := 0.0}
                        Offsets := margin{Top := ScreenMargin}
                        SizeToContent := true
                        Widget := Label
            PlayerUI.AddWidget(Root)
            if (set Labels[Player] = Label) {}
            if (set Roots[Player] = Root) {}

    Show(Label:text_block, Total:int):void =
        if (Minutes := Quotient[Total, 60], Seconds := Mod[Total, 60]):
            if (Seconds < 10):
                Label.SetText(PaddedClockText(Minutes, Seconds))
            else:
                Label.SetText(ClockText(Minutes, Seconds))
        if (Total <= WarningSeconds):
            Label.SetTextColor(NamedColors.Red)
        else:
            Label.SetTextColor(NamedColors.White)
```

### How it flows
1. At the start, fix the end time, then compute what remains every 0.1 seconds.
2. Round it up to whole seconds and check whether it differs from last time.
3. `Refresh` walks the players: it creates a label for those without one, and rewrites the others only when the second changed.
4. At zero, signal `FinishedEvent` and leave the loop.

Time is a single end point, while the screen is per player. Whenever someone joins, the number is computed from the same point.

### Explanation
#### Measure against the end time instead of subtracting
```verse
# fragment
            Remaining := Max(0.0, EndTime - GetSimulationElapsedTime())
```
`Sleep` returns on an update after the given time, so subtracting `TickSeconds` on each return would accumulate delay. With the end time fixed up front, an uneven interval does not stretch the limit. `Max` keeps an overshoot from showing as a negative number.

#### Round up, and keep "did it change" as a value
```verse
# fragment
            if (Seconds := Ceil[Remaining]):
                Changed := logic{Seconds <> ShownSeconds}
                set ShownSeconds = Seconds
```
`Ceil[]` can fail, so it is received with `if`. Rounding up means 0.3 seconds left reads `0:01`, and `0:00` appears only when time is really over.

`<>` answers by succeeding or failing; it does not return a `logic`. Wrapping it in `logic{}` stores the outcome, so `ShownSeconds` can be updated before `Refresh` is called.

#### Nest "create" and "rewrite"
```verse
# fragment
                if (Label := Labels[Player]):
                    if (Changed?):
                        Show(Label, Seconds)
                else:
                    AddLabel(Player, Seconds)
```
Do not write `if (Label := Labels[Player], Changed?)`. A player who already has a label would fall to `else` whenever the second had not changed, and get a second one. The `else` must answer only to "no label".

With this shape a late joiner gets a label on the next check even if the second is the same.

#### Use two messages for the leading zero
```verse
# fragment
        if (Minutes := Quotient[Total, 60], Seconds := Mod[Total, 60]):
            if (Seconds < 10):
                Label.SetText(PaddedClockText(Minutes, Seconds))
```
`Quotient` and `Mod` are both `<decides>`, so they are called with square brackets inside a condition. The text needs both, so they share it. The "below ten" test stays in an inner `if`, because its `else` uses the minutes and seconds too.

Below ten seconds a second `message` with a zero is used. Keeping one message per sentence shape, instead of joining strings, leaves the text translatable ([localizes](../../verse-language/localizes.md)). The color `if` sits outside, since color does not depend on how the text is written.

#### Announce time-up once, as a listenable
```verse
# fragment
    FinishedEvent<public>():listenable(tuple()) =
        FinishedSignal
```
A valueless `event()` can be exposed as `listenable(tuple())`. Outside code can await or subscribe, but cannot declare time-up itself.

A `Signal` is not stored, so waiters must start waiting before time runs out ([events and tasks](../01_VerseLanguage/EventAndTaskSemantics.md)). The `break` right after it means it never fires twice.

#### Clean up the screen when the component ends
```verse
# fragment
        for (Player -> Root : Roots, PlayerUI := GetPlayerUI[Player]):
            PlayerUI.RemoveWidget(Root)
```
The loop in `OnSimulate` stops with the component, but added widgets and subscriptions stay, so `OnEndSimulation` removes them. Leavers are already dropped by rebuilding the maps on `PlayerRemovedEvent`.

### How to place it
1. Create an entity and add `countdown_hud_component`.
2. Set the time limit in `DurationMinutes`.
3. Set `WarningSeconds`, the point where it turns red.
4. Handle time-up in another component that awaits `FinishedEvent`.

### Variations
#### Allow adding time
```verse
# fragment: make EndTime a class variable and set it at the start of OnSimulate
    var EndTime:float = 0.0

    AddSeconds<public>(Seconds:float):void =
        set EndTime += Seconds
```
Change `EndTime :=` in `OnSimulate` to `set EndTime =`. Useful for things like "pick up an item, gain ten seconds". Adding time after it has reached `0:00` does not restart the count.

#### Make it bigger near the end
```verse
# fragment: replace the color if in Show
        if (Total <= WarningSeconds):
            Label.SetTextColor(NamedColors.Red)
            Label.SetTextSize(80.0)
        else:
            Label.SetTextColor(NamedColors.White)
            Label.SetTextSize(56.0)
```
The text grows at the same time it turns red.

## Anti-patterns
Counting starts as soon as the simulation begins. If you have a lobby, start counting from your own start signal instead.

After time-up `0:00` stays on screen, and players who join later do not get it.

Verification: the sample and fragments are type-checked on v44.10. Behavior in UEFN is unverified.

## Related
- [UI text localization](../03_UI_Presentation/UITextLocalization.md)
- [Score display](ScoreHud.md)
