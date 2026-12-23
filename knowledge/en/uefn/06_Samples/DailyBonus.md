# Once-a-day login bonus (Japan time)

> Summary: Use this for a reward each player can claim once per day, switching at midnight JST. The claimed day is saved.
> Applies to: UEFN v44.10 | Confidence: Unverified (the code is type-checked only; not run in UEFN)

## Problem / Background
Without the time-zone offset the day switches at 9 a.m. in Japan, and without saving the day a player can claim again after rejoining.

## Solution
### Sample
(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/Verse }
using { /Fortnite.com/Devices }

# Saved value: the day number of the last claim
daily_bonus_data := class<final><persistable>:
    LastClaimDay:int = -1

var DailyBonusData:weak_map(player, daily_bonus_data) = map{}

# JST is 9 hours ahead of UTC
JstOffsetSeconds:float = 32400.0
SecondsPerDay:float = 86400.0

# Day number that increases by 1 at midnight JST
TodayInJst()<decides><reads>:int =
    Floor[(GetSecondsSinceEpoch() + JstOffsetSeconds) / SecondsPerDay]

# Records and succeeds if not claimed today. Fails if already claimed or the player has left
TryClaimToday(Player:player)<decides><transacts>:void =
    Player.IsActive[]
    Today := TodayInJst[]
    if (Data := DailyBonusData[Player]):
        Data.LastClaimDay < Today
    set DailyBonusData[Player] = daily_bonus_data{LastClaimDay := Today}

daily_bonus_device := class(creative_device):

    @editable
    ClaimButton:button_device = button_device{}

    @editable
    Granter:item_granter_device = item_granter_device{}

    @editable
    AlreadyMessage:hud_message_device = hud_message_device{}

    OnBegin<override>()<suspends>:void =
        Subscription := ClaimButton.InteractedWithEvent.Subscribe(OnPressed)
        defer:
            Subscription.Cancel()
        Sleep(Inf)

    OnPressed(Agent:agent):void =
        if (Player := player[Agent]):
            if (TryClaimToday[Player]):
                Granter.GrantItem(Agent)
            else:
                AlreadyMessage.Show(Agent)
```

### How it flows
1. Cast the `agent` who pressed the button to `player`.
2. `TryClaimToday` compares today's day number with the saved one.
3. If not claimed yet, it saves today's number, and only on success the item is granted.
4. If already claimed, a message says so.

"Check and record" lives in the save function; "grant and notify" lives in the device. You can change the reward or the gadgets without touching the date and persistence rules.

### Explanation
#### Turn a date into an integer that grows by one per day
```verse
# fragment
    Floor[(GetSecondsSinceEpoch() + JstOffsetSeconds) / SecondsPerDay]
```
There is no need to compute year, month and day: "is the number bigger than last time" tells you the day changed, with no month ends or leap years to handle. `Floor` can fail, so `TodayInJst` is `<decides>`. It reads the current time, so it is `<reads>` and cannot be `<computes>` ([GetSecondsSinceEpoch](../../verse-api/Verse/Verse/GetSecondsSinceEpoch.md)).

Adding 9 hours makes the number change at midnight in Japan; without it the change happens at 9:00.

#### Save only the last claimed day
```verse
# fragment
daily_bonus_data := class<final><persistable>:
    LastClaimDay:int = -1
```
If you saved a "claimed today" `logic`, something would have to reset it the next day. With a day number, comparing is enough for it to become claimable again. The default `-1` means "never claimed". If you later add fields and create a record before the first claim, it is still below every day number, so that day can be claimed. The requirements for saved types are in [persistable](../../verse-language/persistable.md).

#### Separate "no record" from "not old enough"
```verse
# fragment
    if (Data := DailyBonusData[Player]):
        Data.LastClaimDay < Today
```
In a `<decides>` function, a failing comparison placed in the body of an `if` fails the whole function. With no record the comparison is skipped and execution continues; with a record dated today or later it fails. These two lines cover all three cases.

Merging them into `if (Data := …, Data.LastClaimDay < Today):` would make "no record" and "already claimed" the same miss, so they could no longer be told apart. The nesting carries meaning here.

#### Finish check and record in the same function
```verse
# fragment
TryClaimToday(Player:player)<decides><transacts>:void =
    Player.IsActive[]
    Today := TodayInJst[]
```
Success means "today's claim was just recorded". Split into a check function and a record function, forgetting the second call would allow unlimited claims. If anything fails midway, no write remains. `Player.IsActive[]` comes first so the save map is never touched with the key of someone who left ([save data patterns](../01_VerseLanguage/SaveDataPatterns.md)).

#### Two ifs, to keep the meaning of else
```verse
# fragment
        if (Player := player[Agent]):
            if (TryClaimToday[Player]):
                Granter.GrantItem(Agent)
            else:
                AlreadyMessage.Show(Agent)
```
An `agent` is not necessarily a player, and only a `player` can key the save. Missing the outer test does nothing; missing the inner one shows "already claimed". Merged with an `else`, a non-player would also end up on the message side.

#### Grant after recording
`GrantItem` cannot be rolled back, so it cannot be part of `TryClaimToday` in the condition. The record is therefore committed first. That order prevents double grants, at the price of not being able to retry a day whose grant did not work. A granter with nothing registered uses up the day.

#### Unsubscribe in a defer
`OnBegin` waits at `Sleep(Inf)`, and the `defer` cancels the subscription when it ends. In sessions that do not use the Verse VM, the outermost `defer` may not run when the function is stopped (not checked in UEFN). [ItemShop](ItemShop.md) describes the form that always cancels.

### How to place it
1. Place one `daily_bonus_device`.
2. Set `ClaimButton` to a button_device.
3. Set `Granter` to an item_granter_device with the reward registered.
4. Set `AlreadyMessage` to a hud_message_device with a text such as "Already claimed today".

### Variations
#### Switch at 5 a.m.
Use 9 hours minus 5 hours, that is 4 hours.

```verse
# fragment
JstOffsetSeconds:float = 14400.0
```

#### Count consecutive days
Add `Streak:int = 0` to `daily_bonus_data`. Add 1 if the last day was `Today - 1`, otherwise reset to 1. The current write rebuilds the value as `daily_bonus_data{LastClaimDay := Today}`, which would reset `Streak` to its default, so set `Streak` there too. Fields with default values can be added after publishing ([PersistableTypeRules](../01_VerseLanguage/PersistableTypeRules.md)).

## Anti-patterns
- `GetSecondsSinceEpoch` returns the same value within one frame or transaction, which is enough for a day check.
- After publishing you cannot freely change the saved type, so choose the fields carefully.
- The number of persistent `weak_map`s is limited. Merge with other save data into one ([SaveDataPatterns](../01_VerseLanguage/SaveDataPatterns.md)).

Verification: the sample and fragments are type-checked on v44.10. Behavior in UEFN is unverified. The standalone checker has no persistent-variable quota configured, so that single error is ignored.

## Related
- [GetSecondsSinceEpoch API](../../verse-api/Verse/Verse/GetSecondsSinceEpoch.md)
- [Save data patterns](../01_VerseLanguage/SaveDataPatterns.md)
- [Real-time schedules](../02_SceneGraphDesign/RealTimeClockAndSchedule.md)
