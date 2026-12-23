# Show a leaderboard ordered by score

> Summary: For ordering per-player scores from the highest and showing only the top few on screen.
> Applies to: UEFN v44.10 | Confidence: Unverified (the code is type-checked only; not run in UEFN)

## Problem / Background
A map of scores has no ranking by itself, and players who left stay on top unless their records are removed.

## Solution
### Sample
(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /UnrealEngine.com/Temporary }
using { /Verse.org/Simulation }

# One row of the leaderboard
score_entry := struct:
    Who:player
    Score:int

leaderboard_device := class(creative_device):

    @editable
    ScoreButton:button_device = button_device{}

    @editable
    BoardDevice:hud_message_device = hud_message_device{}

    @editable
    RankLimit:int = 3

    var Scores:[player]int = map{}
    var Subscriptions:[]cancelable = array{}

    LineText<localizes>(Rank:int, Who:agent, Score:int):message = "{Rank}. {Who} {Score} pts"
    LineBreak<localizes>:message = "\n"

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array:
            ScoreButton.InteractedWithEvent.Subscribe(OnScored)
            GetPlayspace().PlayerRemovedEvent().Subscribe(OnPlayerRemoved)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnScored(Agent:agent):void =
        if (Player := player[Agent]):
            Current := Scores[Player] or 0
            if (set Scores[Player] = Current + 1):
                ShowBoard()

    OnPlayerRemoved(Player:player):void =
        var Kept:[player]int = map{}
        for (Key -> Value : Scores, Key <> Player):
            if (set Kept[Key] = Value) {}
        set Scores = Kept
        ShowBoard()

    # Builds the list ordered from the highest score
    Ranking()<transacts>:[]score_entry =
        Entries := for (Key -> Value : Scores):
            score_entry{Who := Key, Score := Value}
        SortBy(Entries, IsHigher)

    # Succeeding puts Left in front
    IsHigher(Left:score_entry, Right:score_entry)<computes><decides>:void =
        Left.Score > Right.Score

    ShowBoard():void =
        Lines := for (Index -> Entry : Ranking(), Index < RankLimit):
            LineText(Index + 1, Entry.Who, Entry.Score)
        BoardDevice.Show(Join(Lines, LineBreak), ?DisplayTime := 0.0)
```

### How it flows
1. At the start, subscribe to the button and to player removal.
2. A press adds one point for that player in `Scores` and calls `ShowBoard`.
3. `Ranking` turns `Scores` into an array of `score_entry` and orders it with `SortBy`.
4. `ShowBoard` makes a line for each top entry, joins them with line breaks and shows the result.

Only the score map is kept; the board is rebuilt every time it is shown. Storing ranks separately would mean keeping two things in step on every score and every departure.

### Explanation
#### Read the current score, then add
```verse
# fragment
            Current := Scores[Player] or 0
            if (set Scores[Player] = Current + 1):
                ShowBoard()
```
For a first-time player `Scores[Player]` fails, so `or 0` supplies zero. `ShowBoard` is in the body, not the condition: showing something cannot be rolled back, so it cannot be called from a condition.

#### Move the map into an array of structs before sorting
```verse
# fragment
        Entries := for (Key -> Value : Scores):
            score_entry{Who := Key, Score := Value}
```
`SortBy` takes an array. `for` returns an array of the body values, so each key and value becomes one struct row. Keeping the two together means names and points cannot get out of step while sorting.

`score_entry` is a struct, a value type, so changing the sorted list does not touch `Scores`.

#### Write the comparison as "succeeds when left goes first"
```verse
# fragment
    IsHigher(Left:score_entry, Right:score_entry)<computes><decides>:void =
        Left.Score > Right.Score
```
The comparison for `SortBy` does not return a `logic`; it answers by succeeding or failing. Being `<computes>`, it cannot touch state, so it holds only the comparison ([decides](../../verse-language/decides.md)).

For a tie neither order succeeds. `SortBy` is stable, so the input order remains, which is the order of insertion into the map ([SortBy](../../verse-api/UnrealEngine/Temporary/SortBy.md)).

#### Cut to the top entries in the for condition
```verse
# fragment
        Lines := for (Index -> Entry : Ranking(), Index < RankLimit):
            LineText(Index + 1, Entry.Who, Entry.Score)
```
A row that fails the condition runs no body and is not part of the returned array. With an `if` in the body, rows from fourth place down would still each add something. The `for` does not stop early; it still tests the condition on the remaining rows, which is negligible for this many players ([for](../../verse-language/for.md)).

#### Leave the display function without specifiers
`LineText` is a parameterized `message`, which cannot be created inside a `<transacts>` or `<computes>` function (V3512). That is why `Ranking` is `<transacts>` while `ShowBoard` has no specifier ([localizes](../../verse-language/localizes.md)).

The lines stay `message` values and are joined with `Join`, so the line break also has to be a `message`, hence `LineBreak`.

#### Drop a leaver and rebuild
`OnPlayerRemoved` copies everyone except the leaver into a new map. They are inserted in the same order, so ties keep their order. It then calls `ShowBoard` so the absent player's line does not stay on screen until the next point.

### How to place it
1. Place this device, a button and a HUD Message device.
2. Assign them to ScoreButton and BoardDevice.
3. Set how many players to show with RankLimit.

### Variations
#### Ascending order
```verse
# fragment: smaller is better, as with times
    IsFaster(Left:score_entry, Right:score_entry)<computes><decides>:void =
        Left.Score < Right.Score
```
Reverse the comparison and pass this function to SortBy.

#### Order of tied players
```verse
# fragment: break ties by fewer deaths. Add Deaths:int to score_entry
    IsAhead(Left:score_entry, Right:score_entry)<computes><decides>:void =
        Left.Score > Right.Score or (Left.Score = Right.Score and Left.Deaths < Right.Deaths)
```
Join a second condition with or. Without one, tied players keep their original order (SortBy is stable).

#### Same rank for ties
```verse
# fragment: tied players share a rank: players with a higher score + 1
    RankOf(Entry:score_entry, Entries:[]score_entry)<computes>:int =
        Higher := for (Other : Entries, Other.Score > Entry.Score):
            Other
        Higher.Length + 1
```
Compute the rank from the number of players with a higher score instead of the position.

## Anti-patterns
- Treating the "original order" of ties as the order in which players reached that score. It is the order in the map, that is, the order of their first point. Store the time in score_entry if the first to reach a score should win.
- Note that SortBy lives in `/UnrealEngine.com/Temporary`, so its location may change.
- Check in UEFN that the `agent` passed to `LineText` shows up as the player's name.

Verification: the sample is type-checked on v44.10. Behavior in UEFN (including line breaks and how names appear) and the fragments are unverified.

## Related
- [SortBy](../../verse-api/UnrealEngine/Temporary/SortBy.md)
- [First to N points wins](RoundScore.md)
