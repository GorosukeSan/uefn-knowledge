# Random picks that never repeat back to back

> Summary: A sample for drawing topics, songs or enemy types at random without the same one twice in a row.
> Applies to: UEFN v44.10 | Confidence: Unverified (the code is type-checked only; not run in UEFN)

## Problem / Background

Picking with `GetRandomInt` each time can return the same item two or three times in a row, which players read as a bug. You want topics, songs or enemy types in random order without that.

## Solution

### Sample
(type-checked, v44.10)
```verse
using { /Verse.org/Random }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/Verse }

# Every item comes out once before reshuffling
shuffle_bag := class:
    Items:[]string
    var Bag:[]string = array{}
    var Previous:?string = false

    Draw()<transacts><decides>:string =
        if (Bag.Length = 0):
            Refill()
        Item := Bag[0]
        Rest := Bag.Slice[1]
        set Bag = Rest
        set Previous = option{Item}
        Item

    # Refills the bag; moves the head to the back if it repeats
    Refill()<transacts>:void =
        Mixed := Shuffle(Items)
        set Bag = Mixed
        if:
            Shown := Previous?
            Head := Mixed[0]
            Head = Shown
            Rest := Mixed.Slice[1]
        then:
            set Bag = Rest + array{Head}

# Announces one topic at a fixed interval
topic_announcer_component<public> := class<final_super>(component):
    @editable
    Topics<public>:[]string = array{"Jump", "Dance", "Crouch", "Sprint"}

    @editable
    IntervalSeconds<public>:float = 5.0

    MinInterval:float = 0.5

    OnSimulate<override>()<suspends>:void =
        Deck := shuffle_bag{Items := Topics}
        loop:
            if (Topic := Deck.Draw[]):
                Print("next: {Topic}")
            Sleep(Max(IntervalSeconds, MinInterval))
```


### How it flows
1. `shuffle_bag` holds a shuffled bag of everything.
2. `Draw` takes the first item, and `Refill` reshuffles when the bag is empty.
3. The component draws and shows one at a fixed interval.

How to draw is in `shuffle_bag`; when to draw is in the component. The bag knows nothing about time or entities, so it moves as is to drawing on a round start or a button. Unlike picking with `GetRandomInt` each time, every item appears once per cycle.

### Explanation
#### Make it a class because it keeps state
```verse
# fragment
shuffle_bag := class:
    Items:[]string
    var Bag:[]string = array{}
    var Previous:?string = false
```
The remaining items and the last one drawn change on every call. A struct cannot have `var` fields and is copied each time it is passed, so this is a class ([struct](../../verse-language/struct.md)). `Previous` is an option because the first draw has no previous one.

#### Fail when nothing can be drawn, undoing the writes on the way
```verse
# fragment
    Draw()<transacts><decides>:string =
        if (Bag.Length = 0):
            Refill()
        Item := Bag[0]
```
With empty `Items` the bag is still empty after `Refill`, and `Bag[0]` fails. When a `<decides>` function fails, every `set` so far is rolled back, including those inside `Refill`, so no half-done state remains. The caller checks no placeholder value; it writes `if (Topic := Deck.Draw[]):` ([decides](../../verse-language/decides.md)).

#### The function called inside must be rollback-safe too
```verse
# fragment
    Refill()<transacts>:void =
```
`Draw` is `<decides>`, so its body is a failure context. A function without a specifier cannot be rolled back and cannot be called there (V3512). With `<transacts>` it can, and the writes in `Refill` are undone together with a failing `Draw`. `Shuffle`, used inside, is `<transacts>` as well ([transacts](../../verse-language/transacts.md)).

#### Taking the head means rebuilding the rest
```verse
# fragment
        Item := Bag[0]
        Rest := Bag.Slice[1]
        set Bag = Rest
        set Previous = option{Item}
        Item
```
To remove the head of an array, build the rest with `Slice[1]` and store it back. `Item` is read before the bag changes, and the previous item is recorded in the same place. `Draw` is the only way to take an item, so `Previous` cannot be missed.

#### Store the shuffle before the condition
```verse
# fragment
        Mixed := Shuffle(Items)
        set Bag = Mixed
```
These two lines run whether or not a reorder is needed. Put them in the condition of the `if` below and, in the usual case where the head differs from the previous item, the condition fails and the write to the bag is rolled back with it.

#### Reorder only when everything holds
```verse
# fragment
        if:
            Shown := Previous?
            Head := Mixed[0]
            Head = Shown
            Rest := Mixed.Slice[1]
        then:
            set Bag = Rest + array{Head}
```
There is a previous item, there is a head, and they are the same. Any failure means "keep the shuffle as is", so they form one `if`. Instead of reshuffling, the head goes to the back: no retry loop, and each item still appears once.

#### Fixing the seam is enough
Within one cycle nothing appears twice, so a back-to-back repeat can only happen between the last item of one bag and the first of the next (with no duplicates in `Items`). That is why `Draw` does not compare with the previous item; only `Refill` does.

#### Reach the wait even when nothing is drawn
```verse
# fragment
        loop:
            if (Topic := Deck.Draw[]):
                Print("next: {Topic}")
            Sleep(Max(IntervalSeconds, MinInterval))
```
`Sleep` is outside the `if`. Inside it, an empty `Topics` would spin the loop without ever waiting. `Max` covers a zero or negative interval.

### How to place it
1. Add `topic_announcer_component` to any entity.
2. Fill `Topics` with distinct items.
3. Set `IntervalSeconds`.

### Variations

#### Only avoid the previous one

```verse
# fragment
# Picks from 0..Count-1 except Previous, all equally likely
PickExcept(Count:int, Previous:int)<transacts>:int =
    if (Count < 2):
        0
    else if (Previous < 0):
        GetRandomInt(0, Count - 1)
    else:
        Picked := GetRandomInt(0, Count - 2)
        if (Picked >= Previous) then Picked + 1 else Picked
```

Pick among Count-1 values and shift those at or above the previous one. No reroll loop. Pass the result back as `Previous`; start with -1.

#### A separate order for each player

```verse
# fragment
var Decks:[player]shuffle_bag = map{}

DrawFor(Player:player)<transacts><decides>:string =
    if (not Decks[Player]):
        set Decks[Player] = shuffle_bag{Items := Topics}
    Decks[Player].Draw[]

# Subscribe this to PlayerRemovedEvent
Forget(Gone:player):void =
    var Kept:[player]shuffle_bag = map{}
    for (Player->Deck : Decks, Player <> Gone):
        if (set Kept[Player] = Deck) {}
    set Decks = Kept
```

Keep one bag per player, and remove the bag of a player who leaves with `Forget`.

## Anti-patterns

With only two items the result simply alternates. Duplicate strings in `Topics` can appear back to back.

For different probabilities such as rarity, use a weighted draw ([WeightedLoot](WeightedLoot.md)).

Checked: the sample and the variation fragments (merged into the sample) pass the type check on v44.10. Not verified: behavior in UEFN.

## Related
- [Shuffle](../../verse-api/Verse/Random/Shuffle.md)
- [GetRandomInt](../../verse-api/Verse/Random/GetRandomInt.md)
- [WeightedLoot](WeightedLoot.md)
- [VoteSelect](VoteSelect.md)
