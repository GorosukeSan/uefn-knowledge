# Decide a true-or-false quiz by the floor players stand on

> Summary: Use this to show a question and decide who is right by whether they stand on the circle floor or the cross floor when time runs out. Questions are an array you can extend.
> Applies to: UEFN v44.10

## Problem / Background
Each question needs its text on every screen, a deadline, and a decision based on where people stand at that exact moment. Tracking who enters and leaves the floors brings extra cases, such as players who started on a floor or were eliminated on one.

## Solution
### Sample
(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Playspaces }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

quiz_answer<public> := enum{Circle, Cross}

DefaultQuestionText<localizes>:message = "An hour is 60 minutes"

# Settings for one question
quiz_question := class<concrete>:
    @editable
    Text:message = DefaultQuestionText

    @editable
    Answer:quiz_answer = quiz_answer.Circle

# The widgets of one player
quiz_panel := class:
    Question:text_block
    Status:text_block
    Root:canvas

# Put one on the circle floor entity and one on the cross floor entity
quiz_side_component<public> := class<final_super>(component):
    @editable
    Answer<public>:quiz_answer = quiz_answer.Circle

    # Distance from the center of the floor to its edges (cm)
    @editable
    HalfForward<public>:float = 400.0

    @editable
    HalfLeft<public>:float = 400.0

    # Up to this far (cm) above or below the floor counts as standing on it
    @editable
    HeightMargin<public>:float = 300.0

    # Succeeds only when the position is inside the floor area
    Contains<public>(Position:vector3)<transacts><decides>:void =
        Area := Entity.GetGlobalTransform()
        # Convert to the floor's own space, so rotated floors work too
        Offset := (Position - Area.Translation) * Area.Rotation.Invert()
        Abs(Offset.Forward) <= HalfForward
        Abs(Offset.Left) <= HalfLeft
        Abs(Offset.Up) <= HeightMargin

# Put on the parent of the two floors. Runs the questions, judging and display
quiz_floor_component<public> := class<final_super>(component):
    @editable
    Questions:[]quiz_question = array{}

    # Seconds from the start until the first question
    @editable
    StartDelaySeconds:float = 10.0

    @editable
    AnswerSeconds:int = 10

    # How long to show whether the answer was right
    @editable
    RevealSeconds:float = 4.0

    PanelWidth:float = 1000.0
    PanelHeight:float = 190.0
    ScreenMargin:float = 120.0

    TimeText<localizes>(Seconds:int):message = "{Seconds} seconds left"
    CorrectText<localizes>:message = "Correct!"
    WrongText<localizes>:message = "Wrong"
    NoChoiceText<localizes>:message = "You are not on either floor"
    FinishText<localizes>:message = "Quiz over"
    ResultText<localizes>(Correct:int, Total:int):message = "{Correct} of {Total} correct"

    # The running question. Empty while none is running
    var CurrentText:?message = false
    var CorrectCounts:[player]int = map{}
    var Panels:[player]quiz_panel = map{}
    var Subscriptions:[]cancelable = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            set Subscriptions = array:
                Playspace.PlayerAddedEvent().Subscribe(OnPlayerAdded)
                Playspace.PlayerRemovedEvent().Subscribe(OnPlayerRemoved)

    OnSimulate<override>()<suspends>:void =
        Sleep(StartDelaySeconds)
        for (Question : Questions):
            Ask(Question)
        ShowResults()
        Sleep(RevealSeconds)
        ClosePanels()

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        ClosePanels()
        set CurrentText = false
        set CorrectCounts = map{}
        (super:)OnEndSimulation()

    GetCorrectCount<public>(Player:player)<transacts>:int =
        CorrectCounts[Player] or 0

    # The flow of one question
    Ask(Question:quiz_question)<suspends>:void =
        set CurrentText = option{Question.Text}
        for (Player : GetPlayers()):
            ShowQuestion(Player, Question.Text)
        CountDown()
        Judge(Question.Answer)
        Sleep(RevealSeconds)

    CountDown()<suspends>:void =
        var Remaining:int = AnswerSeconds
        loop:
            if (Remaining <= 0):
                break
            for (Player : GetPlayers()):
                ShowStatus(Player, TimeText(Remaining), NamedColors.White)
            Sleep(1.0)
            set Remaining -= 1

    # Checked once, at the moment time runs out
    Judge(Answer:quiz_answer):void =
        for (Player : GetPlayers()):
            if (Choice := GetChoice[Player]):
                if (Choice = Answer):
                    if (set CorrectCounts[Player] = GetCorrectCount(Player) + 1) {}
                    ShowStatus(Player, CorrectText, NamedColors.Lime)
                else:
                    ShowStatus(Player, WrongText, NamedColors.Tomato)
            else:
                ShowStatus(Player, NoChoiceText, NamedColors.Silver)

    # Returns the answer of the floor the player is on. Fails when on neither
    GetChoice(Player:player)<transacts><decides>:quiz_answer =
        Character := Player.GetFortCharacter[]
        Character.IsActive[]
        Position := Character.GetEntity[].GetGlobalTransform().Translation
        Choices := for (Side : Entity.FindDescendantComponents(quiz_side_component), Side.Contains[Position]):
            Side.Answer
        Choices.Length = 1
        Choices[0]

    ShowResults():void =
        set CurrentText = false
        for (Player : GetPlayers()):
            ShowQuestion(Player, FinishText)
            ShowStatus(Player, ResultText(GetCorrectCount(Player), Questions.Length), NamedColors.Gold)

    # Create the panel if the player has none, then change the question
    ShowQuestion(Player:player, Text:message):void =
        if (not Panels[Player], PlayerUI := GetPlayerUI[Player]):
            NewPanel := MakePanel()
            PlayerUI.AddWidget(NewPanel.Root)
            if (set Panels[Player] = NewPanel) {}
        if (Panel := Panels[Player]):
            Panel.Question.SetText(Text)

    ShowStatus(Player:player, Text:message, TextColor:color):void =
        if (Panel := Panels[Player]):
            Panel.Status.SetTextColor(TextColor)
            Panel.Status.SetText(Text)

    ClosePanels():void =
        for (Player -> Panel : Panels, PlayerUI := GetPlayerUI[Player]):
            PlayerUI.RemoveWidget(Panel.Root)
        set Panels = map{}

    GetPlayers()<transacts>:[]player =
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            Playspace.GetPlayers()
        else:
            array{}

    # Show the running question to late joiners too
    OnPlayerAdded(Player:player):void =
        if (Text := CurrentText?):
            ShowQuestion(Player, Text)

    OnPlayerRemoved(Player:player):void =
        # Do not clean up if this person is still here
        if (Entity.GetPlayspaceForEntity[].GetPlayers().Find[Player]):
            return
        var KeptPanels:[player]quiz_panel = map{}
        for (Key -> Value : Panels, Key <> Player):
            if (set KeptPanels[Key] = Value) {}
        set Panels = KeptPanels
        var KeptCounts:[player]int = map{}
        for (Key -> Value : CorrectCounts, Key <> Player):
            if (set KeptCounts[Key] = Value) {}
        set CorrectCounts = KeptCounts

    # Top center. The question first, then the seconds left or the result
    MakePanel():quiz_panel =
        Question := text_block:
            DefaultTextColor := NamedColors.White
            DefaultTextSize := 34.0
            DefaultJustification := text_justification.Center
            AutoWrap := true
        Status := text_block:
            DefaultTextColor := NamedColors.White
            DefaultTextSize := 28.0
            DefaultJustification := text_justification.Center
        Root := canvas:
            Slots := array:
                canvas_slot:
                    Anchors := anchors{Minimum := vector2{X := 0.5, Y := 0.0}, Maximum := vector2{X := 0.5, Y := 0.0}}
                    Alignment := vector2{X := 0.5, Y := 0.0}
                    Offsets := margin{Top := ScreenMargin, Right := PanelWidth, Bottom := PanelHeight}
                    SizeToContent := false
                    Widget := overlay:
                        Slots := array:
                            overlay_slot:
                                HorizontalAlignment := horizontal_alignment.Fill
                                VerticalAlignment := vertical_alignment.Fill
                                Widget := color_block{DefaultColor := NamedColors.Black, DefaultOpacity := 0.7}
                            overlay_slot:
                                HorizontalAlignment := horizontal_alignment.Fill
                                VerticalAlignment := vertical_alignment.Fill
                                Padding := margin{Left := 32.0, Top := 16.0, Right := 32.0, Bottom := 16.0}
                                Widget := stack_box:
                                    Orientation := orientation.Vertical
                                    Slots := array:
                                        stack_box_slot:
                                            HorizontalAlignment := horizontal_alignment.Fill
                                            VerticalAlignment := vertical_alignment.Center
                                            Distribution := option{1.0}
                                            Widget := Question
                                        stack_box_slot:
                                            HorizontalAlignment := horizontal_alignment.Fill
                                            Widget := Status
        quiz_panel{Question := Question, Status := Status, Root := Root}
```

### How it flows
1. Wait `StartDelaySeconds`, then pass `Questions` to `Ask` one at a time.
2. `Ask` shows the question to everyone and `CountDown` counts the remaining seconds.
3. When the count ends, `Judge` checks everyone's position once, adds to the count of those who are right, and shows each player their result.
4. After the last question it shows the number of correct answers, then removes the panels after `RevealSeconds`.

A floor only answers "is this position inside my area". It knows nothing about questions, and the quiz knows nothing about floor sizes, so you can reshape the floors without touching the quiz.

If a button press is enough as an answer, use the shape in [Let players vote on the stage or rules](VoteSelect.md). This sample is for quizzes where players can keep changing their mind by moving until time is up.

### Explanation
#### Keep the text and its answer together in one array
```verse
quiz_question := class<concrete>:
    @editable
    Text:message = DefaultQuestionText

    @editable
    Answer:quiz_answer = quiz_answer.Circle
```
Separate arrays for texts and answers drift apart when you reorder one of them. With a single `class<concrete>` you add questions one by one in the editor. The text is a `message`, so it goes straight to `SetText` and can be translated ([How to build `<localizes>` messages and their constraints](../01_VerseLanguage/LocalizedMessages.md)).

The answer is an `enum`, not a `logic`. The editor shows `Circle` and `Cross`, so nobody has to remember which floor `true` means.

#### Do not track who is on a floor; check once at the deadline
```verse
        CountDown()
        Judge(Question.Answer)
        Sleep(RevealSeconds)
```
The answer only matters at the moment time runs out. Tracking enter and exit events would need separate handling for players who were on the floor from the start or were eliminated on it (section 9 of [Designing area detection](../02_SceneGraphDesign/VolumeZoneDesign.md)). Reading positions when needed leaves nothing to remember.

`Judge` does not suspend, so everyone is judged by their position at the same moment.

#### Compare in the floor's own space
```verse
        Offset := (Position - Area.Translation) * Area.Rotation.Invert()
        Abs(Offset.Forward) <= HalfForward
        Abs(Offset.Left) <= HalfLeft
        Abs(Offset.Up) <= HeightMargin
```
The difference from the floor is rotated by the inverse of the floor's rotation. A floor placed at an angle can then still be compared as "so many cm forward, so many cm left" ([Invert](../../verse-api/Verse/rotation/README.md)).

If any of these comparisons does not hold, the whole function fails. In a `<decides>` function, listing conditions line by line means "succeed when all of them hold".

The floor entity and a character are never at exactly the same height, so `HeightMargin` leaves some room.

#### Look for a floor only when there is a live body
```verse
        Character := Player.GetFortCharacter[]
        Character.IsActive[]
        Position := Character.GetEntity[].GetGlobalTransform().Translation
        Choices := for (Side : Entity.FindDescendantComponents(quiz_side_component), Side.Contains[Position]):
            Side.Answer
        Choices.Length = 1
        Choices[0]
```
The body is a different entity after a respawn, so it is looked up every time instead of being stored. `IsActive[]` keeps an old body from being judged while the player is down ([Attaching things to a player](../02_SceneGraphDesign/PlayerEntity.md)).

`Contains` is in the `for` clause, so floors the player is not on never enter the resulting array. The order of `FindDescendantComponents` is unspecified, so taking the first match when two areas overlap would give an arbitrary answer. `Choices.Length = 1` succeeds only when there is exactly one.

#### Keep "not on a floor" and "wrong" in separate ifs
```verse
            if (Choice := GetChoice[Player]):
                if (Choice = Answer):
```
Merged into `if (Choice := GetChoice[Player], Choice = Answer)`, a player on neither floor would fall into the same `else` and be told "Wrong". The text differs by reason, so the ifs are nested.

The `set` that adds a correct answer sits in the inner body. Conditions only check; writing and showing come after the decision.

#### Give late joiners the current question
```verse
    OnPlayerAdded(Player:player):void =
        if (Text := CurrentText?):
            ShowQuestion(Player, Text)
```
`CurrentText` is a `?message` that is empty while no question is running, so no separate "in progress" flag is needed. The remaining seconds appear within a second, when `CountDown` next writes them for everyone.

`ShowQuestion` creates the panel for anyone who has none, then changes the text. A player whose `GetPlayerUI` failed right after joining gets a panel with the next question.

#### Fix the size of the panel
```verse
                    SizeToContent := false
```
If the panel resized to each question, the screen would shift every time. The panel is fixed and the question wraps with `AutoWrap`. When you change wrapped text with `SetText`, set the slot's `HorizontalAlignment` to `Fill`, or the new text can be held to the width of the shorter previous one (section 11 of [UI without a WBP](../03_UI_Presentation/VerseOnlyUI.md)).

#### Clean up both at the end and on leave
The waits in `OnSimulate` stop with the component, but widgets and subscriptions stay. `OnEndSimulation` calls `ClosePanels` and `Cancel`, and empties the counts ([Managing the cancelable from Subscribe](../01_VerseLanguage/SubscriptionLifecycle.md)). `OnPlayerRemoved` drops a leaver by rebuilding the maps from those who stay.

### How to place it
1. Create a parent entity and add `quiz_floor_component`.
2. Under it, create two floor entities, each with a floor mesh and `quiz_side_component`. Set `Answer` to `Circle` on one and `Cross` on the other.
3. Set `HalfForward` and `HalfLeft` to the distance in cm from the center of the floor to its edges. The entity origin should be at the center of the floor.
4. Keep the two floors apart so their areas do not overlap.
5. Add each question and its answer to `Questions`.

### Variations
#### Start with a button
Add a `basic_interactable_component` to the parent entity and replace the start of `OnSimulate`.

```verse
# Instead of Sleep(StartDelaySeconds)
        if (Interactable := Entity.GetComponent[interactable_component]):
            Interactable.SucceededEvent.Await()
```
The first question waits until someone interacts.

#### Drop the players on the wrong floor
```verse
# In Ask, between Judge and Sleep(RevealSeconds)
        SetWrongSideSolid(Question.Answer, false)
        defer:
            SetWrongSideSolid(Question.Answer, true)
```
```verse
# Add to the class
    SetWrongSideSolid(Answer:quiz_answer, Solid:logic):void =
        for:
            Side : Entity.FindDescendantComponents(quiz_side_component)
            Side.Answer <> Answer
            Mesh := Side.Entity.GetComponent[mesh_component]
        do:
            set Mesh.Visible = Solid
            set Mesh.Collidable = Solid
            set Mesh.Queryable = Solid
```
Nothing happens to the right floor or to a floor without a mesh, so both are filtered in the `for` clause. With the restore in a `defer`, the floor is not left missing if the component ends during the reveal. To bring fallen players back, combine this with [Return to the last standing spot after falling](FallReset.md).

#### Reward players who got everything right
```verse
# Add to the class
    PerfectSignal:event(player) = event(player){}

    PerfectEvent<public>():listenable(player) =
        PerfectSignal
```
```verse
# At the end of the for in ShowResults
            if (Questions.Length > 0, GetCorrectCount(Player) = Questions.Length):
                PerfectSignal.Signal(Player)
```
Put the reward itself in another component that subscribes to `PerfectEvent`.

## Anti-patterns
- Expecting an exact countdown. It is made of repeated `Sleep(1.0)` calls, so it takes a few frames longer than `AnswerSeconds` ([Same-frame processing order and when to use Sleep](../01_VerseLanguage/FrameTimingAndSleep.md)).
- Scaling the floor mesh and forgetting the area. Update `HalfForward` and `HalfLeft` as well.
- Comparing late joiners with everyone else. Their count only covers questions asked after they joined, while the total is still all questions.
- Expecting it to run again each round. The questions run once after the component starts. For one run per round, start it from the round start as in [Player join and round-boundary lifecycle](../04_Gameplay_Platform/PlayerJoinAndRoundLifecycle.md).

## Related
- [Vote for a stage or rule](VoteSelect.md)
- [Remaining time display](CountdownHud.md)
- [Volume and zone design](../02_SceneGraphDesign/VolumeZoneDesign.md)
