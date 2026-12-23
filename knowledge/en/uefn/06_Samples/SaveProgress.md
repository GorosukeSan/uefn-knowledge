# Keep how far a player got until next time

> Summary: For remembering things like "reached stage 3 last time" after the player leaves the island.
> Applies to: UEFN v44.10 | Confidence: Unverified (the code is type-checked only; not run in UEFN)

## Problem / Background
A normal variable is gone when the session ends. Progress has to go into a persistent weak_map, and touching it for a player who has left causes a runtime error.

## Solution
### Sample
(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# The saved shape. After publishing, do not remove fields or change their types
progress_data := class<final><persistable>:
    BestStage:int = 0

var ProgressMap:weak_map(player, progress_data) = map{}

# All reads and writes go through these two. They fail for players who left
LoadBestStage(Player:player)<decides><transacts>:int =
    Player.IsActive[]
    if (Data := ProgressMap[Player]):
        Data.BestStage
    else:
        0

SaveBestStage(Player:player, Stage:int)<decides><transacts>:void =
    Player.IsActive[]
    Stage > LoadBestStage[Player]
    set ProgressMap[Player] = progress_data{BestStage := Stage}

# Tells the device which stage's trigger was stepped on
stage_listener := class:
    Owner:progress_device
    Stage:int

    OnTriggered(MaybeAgent:?agent):void =
        if (Agent := MaybeAgent?):
            Owner.Reach(Agent, Stage)

progress_device := class(creative_device):

    # In stage order (the first is stage 1)
    @editable
    StageTriggers:[]trigger_device = array{}

    @editable
    ShowButton:button_device = button_device{}

    @editable
    MessageDevice:hud_message_device = hud_message_device{}

    var Subscriptions:[]cancelable = array{}

    BestText<localizes>(Stage:int):message = "Best: stage {Stage}"

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array{ShowButton.InteractedWithEvent.Subscribe(OnShow)}
        for (Index -> Trigger : StageTriggers):
            Listener := stage_listener{Owner := Self, Stage := Index + 1}
            set Subscriptions += array{Trigger.TriggeredEvent.Subscribe(Listener.OnTriggered)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    Reach(Agent:agent, Stage:int):void =
        if (Player := player[Agent], SaveBestStage[Player, Stage]):
            MessageDevice.Show(Agent, BestText(Stage))

    OnShow(Agent:agent):void =
        if (Player := player[Agent], Stage := LoadBestStage[Player]):
            MessageDevice.Show(Agent, BestText(Stage))
```

### How it flows
1. At the start, subscribe to the button and to each stage trigger. A `stage_listener` holds the stage number for its trigger.
2. Stepping on a trigger makes `Reach` call `SaveBestStage` and show the result only when the record improved.
3. Pressing the button makes `OnShow` read with `LoadBestStage` and show it to that player.
4. There is one store, `ProgressMap`, and only the two read and write functions touch it.

Limiting access to two entry points means the rules "never key on a departed player" and "never lower a record" are not left to callers.

### Explanation
#### Put saved values in a module-level weak_map
```verse
# fragment
var ProgressMap:weak_map(player, progress_data) = map{}
```
Ordinary variables and maps in a component disappear when the session ends. A `weak_map(player, ...)` is treated as save data, and its value type must be `<persistable>`. It cannot be counted or enumerated, so it suits "read my own record" ([weak_map](../../verse-language/weak_map.md)).

The saved type is a class rather than an `int` so fields can be added later ([PersistableTypeRules](../01_VerseLanguage/PersistableTypeRules.md)).

#### Check IsActive first in every read and write
```verse
# fragment
    Player.IsActive[]
    if (Data := ProgressMap[Player]):
        Data.BestStage
    else:
        0
```
Touching a persistent map with a departed player as the key is a runtime error. With the check at the top of a `<decides>` function, the whole function fails for a departed player and callers have to handle it in an `if`.

No record is not a failure; it returns 0. Failure is reserved for "you must not read this". So a first-time player pressing the button sees stage 0 ([SaveDataPatterns](../01_VerseLanguage/SaveDataPatterns.md)).

#### Make "only if further" a condition line
```verse
# fragment
    Player.IsActive[]
    Stage > LoadBestStage[Player]
    set ProgressMap[Player] = progress_data{BestStage := Stage}
```
In a `<decides>` function each line can act as a condition. When the comparison fails, the function fails there and the `set` below never runs, so the record cannot go down without any `if`. The function is also `<transacts>`, so if a later part of the caller's condition fails, the write is rolled back too ([decides](../../verse-language/decides.md)).

#### Use a successful save as the condition for showing
```verse
# fragment
        if (Player := player[Agent], SaveBestStage[Player, Stage]):
            MessageDevice.Show(Agent, BestText(Stage))
```
Not a player, already left, or not further: in every case nothing is shown, so the checks share one condition. This works because `SaveBestStage` answers by failing rather than returning a `logic`. If you need a different message per reason, move the comparison to the caller and split the `if`.

#### Let a listener carry the stage number
`TriggeredEvent` passes only an `?agent`, not which trigger fired. So one `stage_listener` is created per trigger and its method is subscribed. The number is `Index + 1`, so the order in the array is the stage order.

The payload is `?agent` because a trigger can fire without a person, and `MaybeAgent?` continues only when there is one. The `cancelable` values are collected and cancelled in `OnEnd`.

### How to place it
1. Place this device and one trigger per stage boundary.
2. Add the triggers to StageTriggers in stage order.
3. Assign the button to ShowButton and a HUD Message device to MessageDevice.

### Variations
#### Save more values
```verse
# fragment: adding a field. Give new fields a default, and copy every value when writing
progress_data := class<final><persistable>:
    BestStage:int = 0
    ClearCount:int = 0

AddClear(Player:player)<decides><transacts>:void =
    Player.IsActive[]
    Old := ProgressMap[Player] or progress_data{}
    set ProgressMap[Player] = progress_data{BestStage := Old.BestStage, ClearCount := Old.ClearCount + 1}
```
With defaults, existing saves can still be read. A field you forget to copy goes back to its default, so update SaveBestStage the same way.

#### Resume from there
Keep an array of spawn points in stage order and move the player to index `LoadBestStage[Player] - 1`; arrays start at 0. A player with no record gets -1, so the array lookup fails and they can simply stay at the first spawn point. See [Teleport and stasis](../04_Gameplay_Platform/TeleportAndStasis.md).

## Anti-patterns
- Removing, renaming or retyping saved fields after publishing. See [PersistableTypeRules](../01_VerseLanguage/PersistableTypeRules.md).
- Adding one weak_map per value. The number of persistent maps is limited per project; put the values into one class. See [WeakMapScopes](../01_VerseLanguage/WeakMapScopes.md).

Verification: the sample is type-checked on v44.10. Behavior in UEFN, persistence across sessions and the fragments are unverified.

## Related
- [Reading and writing save data](../01_VerseLanguage/SaveDataPatterns.md)
- [Save data operations](../04_Gameplay_Platform/SaveDataOperations.md)
