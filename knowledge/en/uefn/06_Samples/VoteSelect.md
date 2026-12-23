# Let players vote on the stage or rules

> Summary: For choosing the next stage or rule by vote. Buttons are the choices, and the most voted one runs after voting closes.
> Applies to: UEFN v44.10 | Confidence: Unverified (the code is type-checked only; not run in UEFN)

## Problem / Background
A button event only says who pressed it, not which choice it stands for. Votes also need to be limited to one per player, and ties need a rule.

## Solution
### Sample
(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Playspaces }
using { /Verse.org/Simulation }
using { /Verse.org/Random }

# Remembers which choice each button stands for
vote_listener := class:
    Owner:vote_select_device
    ChoiceIndex:int

    OnPressed(Agent:agent):void =
        Owner.RecordVote(Agent, ChoiceIndex)

vote_select_device := class(creative_device):

    @editable
    VoteButtons:[]button_device = array{}

    # Fired for the winner; same order as the buttons
    @editable
    ResultTriggers:[]trigger_device = array{}

    @editable
    MessageDevice:hud_message_device = hud_message_device{}

    @editable
    VoteSeconds:float = 20.0

    var Votes:[player]int = map{}
    var Subscriptions:[]cancelable = array{}

    OpenText<localizes>:message = "Vote now"
    ResultText<localizes>(Number:int, Count:int):message = "Choice {Number} wins ({Count} votes)"

    OnBegin<override>()<suspends>:void =
        # Clear what a previous run may have left
        set Votes = map{}
        for (Button : VoteButtons):
            Button.Enable()
        for (Index -> Button : VoteButtons):
            Listener := vote_listener{Owner := Self, ChoiceIndex := Index}
            set Subscriptions += array{Button.InteractedWithEvent.Subscribe(Listener.OnPressed)}
        set Subscriptions += array{GetPlayspace().PlayerRemovedEvent().Subscribe(OnPlayerRemoved)}
        MessageDevice.Show(OpenText, ?DisplayTime := 3.0)
        Sleep(VoteSeconds)
        Close()
        Decide()

    OnEnd<override>():void =
        Close()

    # Closes voting; later presses are ignored
    Close():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        for (Button : VoteButtons):
            Button.Disable()

    # Pressing again overwrites, so one vote per player
    RecordVote(Agent:agent, ChoiceIndex:int):void =
        if (Player := player[Agent], set Votes[Player] = ChoiceIndex) {}

    OnPlayerRemoved(Player:player):void =
        var Remaining:[player]int = map{}
        for (Key -> Value : Votes, Key <> Player):
            if (set Remaining[Key] = Value) {}
        set Votes = Remaining

    CountVotes(ChoiceIndex:int):int =
        var Count:int = 0
        for (Key -> Value : Votes, Value = ChoiceIndex):
            set Count += 1
        Count

    Decide():void =
        var BestCount:int = -1
        var Winners:[]int = array{}
        for (Index -> Button : VoteButtons):
            Count := CountVotes(Index)
            if (Count > BestCount):
                set BestCount = Count
                set Winners = array{Index}
            else if (Count = BestCount):
                set Winners += array{Index}
        # Ties are broken at random
        if (Winner := Winners[GetRandomInt(0, Winners.Length - 1)], Trigger := ResultTriggers[Winner]):
            MessageDevice.Show(ResultText(Winner + 1, BestCount), ?DisplayTime := 5.0)
            Trigger.Trigger()
```

### How it flows
1. Create and subscribe one `vote_listener` per button, each remembering its number.
2. Until voting closes, write each presser's vote into `Votes`.
3. Close: cancel the subscriptions, disable the buttons, and count the votes.
4. Fire the `ResultTriggers` entry of the top number (drawn at random on a tie).

Votes are kept as one per player; no running total per choice is kept, because counting once at closing is enough.

### Explanation
#### Let the subscribed object carry the button number
```verse
# fragment
vote_listener := class:
    Owner:vote_select_device
    ChoiceIndex:int
```
`InteractedWithEvent` passes only the `agent` who pressed, not which button. Create one object per button holding its number and subscribe its method: however many buttons there are, one receiving function is enough. The index in `for (Index -> Button : VoteButtons)` is the number.

#### Get one vote per player by overwriting the map
```verse
# fragment
        if (Player := player[Agent], set Votes[Player] = ChoiceIndex) {}
```
The key is the player, so pressing again only replaces the value. No "has already voted" branch is needed. An `agent` that is not a `player` and a failed `set` both mean "do nothing", so they are one condition with an empty body. To forbid changing a vote, add `not Votes[Player]` to the conditions.

#### Count at closing time
```verse
# fragment
        for (Key -> Value : Votes, Value = ChoiceIndex):
            set Count += 1
```
Keeping a total per choice would require subtracting on every re-vote and departure, and forgetting one would leave it wrong. Recounting from the list of votes cannot drift. With `Value = ChoiceIndex` in the condition, votes for other numbers never enter the body ([for](../../verse-language/for.md)).

#### Make closing safe to call more than once
```verse
# fragment
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
```
`Close` is called both at closing time and from `OnEnd`. The array is emptied after cancelling, so the second call has nothing left to cancel. Neither `Close` nor `Decide` waits, so votes cannot change between closing and the end of the count ([subscription lifetime](../01_VerseLanguage/SubscriptionLifecycle.md)).

#### Collect the candidates on a tie, then draw
```verse
# fragment
            if (Count > BestCount):
                set BestCount = Count
                set Winners = array{Index}
            else if (Count = BestCount):
                set Winners += array{Index}
```
"Replace when higher, append when equal" leaves every top number in `Winners`. `BestCount` starts at `-1`, so the first number becomes a candidate even with 0 votes. Letting the earlier one win would favor choice 1 on ties.

#### Take the winner and its device in one condition
```verse
# fragment
        if (Winner := Winners[GetRandomInt(0, Winners.Length - 1)], Trigger := ResultTriggers[Winner]):
```
Reading an array can fail, so it proceeds only when both the number and the trigger are found. With no trigger for that number, neither the message nor the device runs. `GetRandomInt` includes both ends, hence `Length - 1`. It is `<transacts>`, so it can be called inside a condition ([GetRandomInt](../../verse-api/Verse/Random/GetRandomInt.md)).

#### Drop a leaving player's vote by rebuilding
Left in place, the vote of someone who is gone could decide the result. `OnPlayerRemoved` copies everyone's vote except the leaver's into a new map and swaps it in. No separate totals are kept, so the list of votes is the only thing to fix ([map](../../verse-language/map.md)).

### How to place it
1. Place one button per choice and assign them to `VoteButtons` in order.
2. Place the same number of triggers, assign them to `ResultTriggers` in the same order, and connect each to what should happen.
3. Assign a HUD Message device to `MessageDevice`.
4. Set `VoteSeconds`.

### Variations
#### Close as soon as everyone has voted
```verse
# fragment: replace Sleep(VoteSeconds) in OnBegin with WaitForVotes() and add this function
    WaitForVotes()<suspends>:void =
        race:
            Sleep(VoteSeconds)
            loop:
                Sleep(0.5)
                Players := GetPlayspace().GetPlayers()
                Voted := for (Player : Players, Choice := Votes[Player]):
                    Choice
                if (Players.Length > 0, Voted.Length = Players.Length):
                    break
```
`race` makes "time up" compete with "everyone voted". `Votes[Player]` sits in the `for` condition, so players who have not voted never enter `Voted`; the array length is the number of voters.

#### Use a fixed choice when nobody votes
```verse
# fragment: add at the top of Decide; use the first choice when nobody voted
        if (Votes.Length = 0, Default := ResultTriggers[0]):
            Default.Trigger()
            return
```
Without this, all choices tie at 0 votes and one is drawn at random.

## Anti-patterns
- Fewer triggers than buttons. Nothing happens when the missing number wins.
- Voting again next round without resetting. `OnBegin` empties `Votes` and enables the buttons for this reason. To vote several times in one game, do the same and subscribe again. See [player join and round lifecycle](../04_Gameplay_Platform/PlayerJoinAndRoundLifecycle.md).

Verification: the sample and fragments are type-checked on v44.10. Behavior in UEFN is unverified.

## Related
- [Start once enough players have joined](CountdownStart.md)
- [Cleaning up after players leave](../04_Gameplay_Platform/PlayerLeaveCleanup.md)
