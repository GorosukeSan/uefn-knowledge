# Show each player their score on screen

> Summary: For when points should appear on the player's own screen right away. A score label sits at the top right and is rewritten when points change.
> Applies to: UEFN v44.10 | Confidence: Unverified (the code is type-checked only; not run in UEFN)

## Problem / Background
A score HUD needs one label per player, has to change only when the score changes, and has to drop the data of players who leave.

## Solution
### Sample
(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

# Shows each player's own score at the top right
score_hud_device := class(creative_device):

    # Each trigger gives the triggering player one award of points
    @editable
    ScoreTrigger:trigger_device = trigger_device{}

    @editable
    PointsPerTrigger:int = 10

    ScreenMargin:float = 40.0

    ScoreText<localizes>(Score:int):message = "Score {Score}"

    var Scores:[player]int = map{}
    var Labels:[player]text_block = map{}
    var Roots:[player]canvas = map{}
    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array:
            GetPlayspace().PlayerAddedEvent().Subscribe(OnPlayerAdded)
            GetPlayspace().PlayerRemovedEvent().Subscribe(OnPlayerRemoved)
            ScoreTrigger.TriggeredEvent.Subscribe(OnTriggered)
        for (Player : GetPlayspace().GetPlayers()):
            OnPlayerAdded(Player)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        for (Player -> Root : Roots, PlayerUI := GetPlayerUI[Player]):
            PlayerUI.RemoveWidget(Root)
        set Subscriptions = array{}
        set Scores = map{}
        set Labels = map{}
        set Roots = map{}

    AddScore<public>(Player:player, Amount:int):void =
        var Score:int = Amount
        if (Current := Scores[Player]):
            set Score += Current
        if (set Scores[Player] = Score) {}
        if (Label := Labels[Player]):
            Label.SetText(ScoreText(Score))

    OnTriggered(MaybeAgent:?agent):void =
        if (Player := player[MaybeAgent?]):
            AddScore(Player, PointsPerTrigger)

    OnPlayerAdded(Player:player):void =
        if (not Roots[Player], PlayerUI := GetPlayerUI[Player]):
            Label := text_block:
                DefaultText := ScoreText(0)
                DefaultTextColor := NamedColors.White
                DefaultTextSize := 36.0
            Root := MakeRoot(Label)
            PlayerUI.AddWidget(Root)
            if (set Labels[Player] = Label) {}
            if (set Roots[Player] = Root) {}
            # If points already exist, show them
            AddScore(Player, 0)

    OnPlayerRemoved(Player:player):void =
        var NewScores:[player]int = map{}
        for (Key -> Value : Scores, Key <> Player):
            if (set NewScores[Key] = Value) {}
        set Scores = NewScores
        var NewLabels:[player]text_block = map{}
        for (Key -> Value : Labels, Key <> Player):
            if (set NewLabels[Key] = Value) {}
        set Labels = NewLabels
        var NewRoots:[player]canvas = map{}
        for (Key -> Value : Roots, Key <> Player):
            if (set NewRoots[Key] = Value) {}
        set Roots = NewRoots

    # Pinned to the top right, with a black backing
    MakeRoot(Label:text_block):canvas =
        canvas:
            Slots := array:
                canvas_slot:
                    Anchors := anchors{Minimum := vector2{X := 1.0, Y := 0.0}, Maximum := vector2{X := 1.0, Y := 0.0}}
                    Alignment := vector2{X := 1.0, Y := 0.0}
                    Offsets := margin{Left := -ScreenMargin, Top := ScreenMargin}
                    SizeToContent := true
                    Widget := overlay:
                        Slots := array:
                            overlay_slot:
                                HorizontalAlignment := horizontal_alignment.Fill
                                VerticalAlignment := vertical_alignment.Fill
                                Widget := color_block{DefaultColor := NamedColors.Black, DefaultOpacity := 0.6}
                            overlay_slot:
                                Padding := margin{Left := 24.0, Top := 8.0, Right := 24.0, Bottom := 8.0}
                                Widget := Label
```

### How it flows
1. Subscribe to join, leave and the trigger, then create a HUD for players already there.
2. When the trigger fires, add points to the triggering player's entry in `Scores`.
3. After adding, rewrite only that player's label with `SetText`.
4. Drop leavers from all three maps, and remove the widgets when the device ends.

Points (`Scores`), labels (`Labels`) and outer widgets (`Roots`) are kept apart because they have different jobs. A score is kept even for a player with no screen, the label is for rewriting, and the root is for removal.

### Explanation
#### Key the widgets by player
```verse
# fragment
    var Scores:[player]int = map{}
    var Labels:[player]text_block = map{}
    var Roots:[player]canvas = map{}
```
If one `text_block` were shared, one player's score would show on every screen. A widget can only have one parent, so the whole tree is built per player. The key is `player` rather than a body, because what matters is who owns the screen, and it stays the same across respawns.

`Root` wraps `Label`, so the inner label has to be remembered to change the text later. `SetText` is enough; nothing is rebuilt.

#### Merge the conditions that prevent a second HUD
```verse
# fragment
        if (not Roots[Player], PlayerUI := GetPlayerUI[Player]):
```
`OnPlayerAdded` is called both by the join event and by the loop over players already present. The join event has also been seen arriving twice for one player, so `not Roots[Player]` makes sure only one HUD is built however often it is called. As long as nothing waits between subscribing and looping, either order is safe ([joining and rounds](../04_Gameplay_Platform/PlayerJoinAndRoundLifecycle.md)).

"Already built" and "no screen available" both mean doing nothing, so they share one condition. The `AddScore(Player, 0)` afterwards adds nothing; it runs the display path so existing points appear.

#### Separate recording the score from showing it
```verse
# fragment
        if (set Scores[Player] = Score) {}
        if (Label := Labels[Player]):
            Label.SetText(ScoreText(Score))
```
Writing to a map is a failable expression, so it needs a failure context such as `if`. There is nothing to do inside, hence `{}`.

Do not merge the two. For a player with no label yet, the whole condition would fail and roll back the score just written ([failure](../../verse-language/failure.md)). The points should survive without a screen.

#### Build the message with a parameterized function
```verse
# fragment
    ScoreText<localizes>(Score:int):message = "Score {Score}"
```
`text_block` takes a `message`, not a `string`. To insert a number, make the whole sentence a `<localizes>` function with a parameter. Such a function cannot be called inside an `if` condition (V3512), so the sample calls it in the body ([localizes](../../verse-language/localizes.md)).

#### Rebuild the maps from what stays
```verse
# fragment
        for (Key -> Value : Scores, Key <> Player):
            if (set NewScores[Key] = Value) {}
```
The maps here have no key removal, so the entries to keep are copied into a new map ([map](../../verse-language/map.md)). The `for` condition picks what stays and the body does the write. Without this, unused widgets pile up over a long session.

#### Remove the widgets, then forget them
```verse
# fragment
        for (Player -> Root : Roots, PlayerUI := GetPlayerUI[Player]):
            PlayerUI.RemoveWidget(Root)
```
A player for whom `GetPlayerUI` fails is skipped by the condition and the loop goes on, so one failure does not leave the rest behind.

The maps are emptied afterwards. An old entry left in `Roots` would make a second run of `OnBegin` think the HUD exists and show nothing. Subscriptions are not undone automatically either, so the `cancelable` values are cancelled ([subscription lifetime](../01_VerseLanguage/SubscriptionLifecycle.md)).

### How to place it
1. Place a `score_hud_device` in the level.
2. Set `ScoreTrigger` to the trigger_device that should award points.
3. Set `PointsPerTrigger`.

### Variations
#### Show a shared total
```verse
# fragment: add to the class and call AddTotal(Amount) at the end of AddScore
    var Total:int = 0

    TotalText<localizes>(Score:int):message = "Total {Score}"

    AddTotal(Amount:int):void =
        set Total += Amount
        for (Label : Labels):
            Label.SetText(TotalText(Total))
```
This shows the total instead of the player's own score. Joining also goes through `AddScore(Player, 0)`, so late joiners see the current total. Reset `Total` to 0 in `OnEnd` as well. To show both, create a second label.

#### Signal when a goal score is reached
```verse
# fragment: GoalScore goes with the other @editable fields; put the if at the end of AddScore
    @editable
    GoalScore:int = 100

    GoalSignal:event(player) = event(player){}

        if (Score >= GoalScore, Score - Amount < GoalScore):
            GoalSignal.Signal(Player)
```
It signals only at the moment the goal is crossed. Put the win handling in whatever receives the event.

## Anti-patterns
A trigger fired directly by another device may have no triggering player. No points are added then.

Scores last only for the session. Keeping them needs save data.

If other HUD parts are on screen, keep them from overlapping ([Widget layering and visibility](../03_UI_Presentation/WidgetLayeringAndVisibility.md)).

If `GetPlayerUI` fails right after a player joins, that player gets no score display. If you see that, wait a moment and call `OnPlayerAdded` again.

Verification: the sample and fragments are type-checked on v44.10. Behavior in UEFN is unverified.

## Related
- [Per-player widget base design](../03_UI_Presentation/PlayerWidgetLifecycle.md)
- [Remaining time display](CountdownHud.md)
