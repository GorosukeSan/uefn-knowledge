# Weighted loot lottery

> Summary: Use this when a button gives an item and some items should be common while others are rare.
> Applies to: UEFN v44.10 | Confidence: Unverified (the code is type-checked only; not run in UEFN)

## Problem / Background
With only uniform random picks you would have to list the same granter many times to change the odds.

## Solution
### Sample
(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/Random }
using { /Fortnite.com/Devices }

# One lottery candidate. A larger weight is picked more often
loot_entry := class<concrete>:
    @editable
    Granter:item_granter_device = item_granter_device{}

    @editable
    Weight:int = 1

weighted_loot_device := class(creative_device):

    @editable
    Entries:[]loot_entry = array{}

    @editable
    LootButton:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Subscription := LootButton.InteractedWithEvent.Subscribe(OnPressed)
        defer:
            Subscription.Cancel()
        Sleep(Inf)

    OnPressed(Agent:agent):void =
        if (Entry := PickEntry[]):
            Entry.Granter.GrantItem(Agent)

    # Draw a number within the total weight and return the entry that contains it
    # Fails if there is no entry or the total weight is 0 or less
    PickEntry()<decides><transacts>:loot_entry =
        var Total:int = 0
        for (Entry : Entries, Entry.Weight > 0):
            set Total += Entry.Weight
        Total > 0
        var Remaining:int = GetRandomInt(1, Total)
        var Picked:?loot_entry = false
        for (Entry : Entries, Entry.Weight > 0, Remaining > 0):
            set Remaining -= Entry.Weight
            if (Remaining <= 0):
                set Picked = option{Entry}
        Picked?
```

### How it flows
1. When the button is pressed, `PickEntry` chooses one candidate.
2. `PickEntry` totals only the candidates whose weight is 1 or more.
3. It draws a number from 1 to the total and subtracts each weight in turn; where it reaches 0 or below is the winner.
4. Only when something was picked does that candidate's `Granter` hand it out.

Picking and granting are separate. `PickEntry` never touches a granter; it just returns a candidate. So you can change how odds are decided without touching delivery, and extras such as showing the result go on the caller's side.

### Explanation
#### Make one candidate an editable class
```verse
# fragment
loot_entry := class<concrete>:
    @editable
    Granter:item_granter_device = item_granter_device{}
```
One class keeps an item and its weight together when you add or remove elements (for `<concrete>`, see [concrete](../../verse-language/concrete.md)). A weight is a ratio to the other candidates, not a percentage. The total does not have to be 100, so adding a candidate does not mean rewriting the other numbers.

#### Report "nothing to pick" by failing
```verse
# fragment
    PickEntry()<decides><transacts>:loot_entry =
        var Total:int = 0
```
The return type is a plain `loot_entry`, so the caller writes `if (Entry := PickEntry[]):` and uses `Entry` only when there is one. No placeholder candidate is needed for an empty list. `<transacts>` is required because a function that writes local `var`s is called from a condition ([decides](../../verse-language/decides.md)).

#### Filter both loops the same way
```verse
# fragment
        for (Entry : Entries, Entry.Weight > 0):
            set Total += Entry.Weight
        Total > 0
```
Nothing is done for candidates with weight 0 or less, so the test sits in the `for` clause. What matters is that the totalling loop and the subtracting loop use the same test. If only one of them filtered, a negative weight would make the total and the ranges disagree, skewing the odds or picking nothing.

`Total > 0` fails here to leave early. According to the digest, `GetRandomInt` accepts its bounds in either order, so `GetRandomInt(1, 0)` would not raise an error to tell you ([GetRandomInt](../../verse-api/Verse/Random/GetRandomInt.md)).

#### Skip the rest with the condition once there is a winner
```verse
# fragment
        for (Entry : Entries, Entry.Weight > 0, Remaining > 0):
            set Remaining -= Entry.Weight
            if (Remaining <= 0):
                set Picked = option{Entry}
```
With weights 70, 25, 5 and `Remaining` at 80, subtracting 70 leaves 10 and subtracting 25 goes to 0 or below, so the second wins. The `for` conditions are evaluated again for each element, so the value of `Remaining` after the subtraction decides whether the next body runs. Once there is a winner, the body no longer runs and `Picked` is not overwritten.

`Remaining <= 0`, on the other hand, has to be an `if` in the body, because it looks at the value after the subtraction. If the subtraction moved into the conditions with it, every miss would roll the subtraction back and the number would never go down.

Filtering does not stop the loop; the remaining elements are still tested. There is no `break` that leaves only the `for`, so with a very long list, use a function that leaves with `return` ([for](../../verse-language/for.md)).

#### Turn the option back into failure at the end
```verse
# fragment
        var Picked:?loot_entry = false
```
The result found mid-loop is held in an option and unwrapped by `Picked?` on the last line. If it is empty the function fails, so an empty option never leaks to the caller.

#### Pick in the condition, grant in the body
```verse
# fragment
        if (Entry := PickEntry[]):
            Entry.Granter.GrantItem(Agent)
```
Everything up to drawing the number can be rolled back; `GrantItem` cannot, so only the choice goes in the condition. The `cancelable` from the subscription is released by `defer`, and `Sleep(Inf)` keeps `OnBegin` from ending ([defer](../../verse-language/defer.md)).

### How to place it
1. Place `weighted_loot_device` in the level.
2. Set `LootButton` to a button_device.
3. Add elements to `Entries` and set each `Granter` (item_granter_device) and `Weight`.
4. Set `Weight` to 0 to disable a candidate.

### Variations
#### Show what was won
Add an `@editable` `hud_message_device` to `loot_entry` and `Show` it after granting.

```verse
# fragment (add to loot_entry)
@editable
Message:hud_message_device = hud_message_device{}
```

#### Draw without repeats
Keep the remaining candidates in a `var Pool` array. Make `PickEntry` loop with `for (Index -> Entry : Pool, ...)` and return the winning index too, then drop it with `RemoveElement[Index]` before the next draw. `loot_entry` is not a comparable class, so `Find` cannot look up its index. For per-player removal, use `[agent][]loot_entry` and delete entries of players who leave.

## Anti-patterns
- A granter with no item registered grants nothing. Register items unless you mean it as a miss.
- Rapid presses draw once per press. Limit it with the button's own count or a cooldown.
- A small-weight prize may never appear. A guarantee needs its own counting logic.

Verification: the sample and fragments are type-checked on v44.10. Behavior in UEFN is unverified.

## Related
- [GetRandomInt API](../../verse-api/Verse/Random/GetRandomInt.md)
- [Failable idioms](../01_VerseLanguage/FailableIdioms.md)
- [Buy with coins](ItemShop.md)
