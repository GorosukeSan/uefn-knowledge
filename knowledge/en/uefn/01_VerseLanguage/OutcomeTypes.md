# Returning success and reason (result / enum / option over logic)

> Summary: Express an operation with several failure reasons as an enum, processing that carries an error value as `result`, and "unset" as an option. Do not use a logic whose meaning cannot be read, special values such as 0, or a getter that "creates a default if missing". Refer to this when deciding a function's return type.
> Applies to: UEFN v43.00

## Problem / Background
- Returning logic leaves the UI unable to show the reason (insufficient balance / already owned / save failed).
- Using `0` for "unset" cannot be distinguished from a legitimate 0.
- A getter that papers over a missing value by creating `{}` on access hides missing initialization.

## Solution
### 1. Use an enum when there are several reasons
```verse
purchase_result := enum:
    Purchased
    AlreadyOwned
    InsufficientFunds
    InvalidItem
    SaveFailed
    PurchasedButNotApplied      # do not undo the purchase when only a later step fails
```
Make end reasons the same way, such as `finish_reason := enum{Completed, Aborted}`.

A function returns the enum and the caller branches the display with case:
```verse
using { /Verse.org/Simulation }

# The result of a purchase. One value per reason
purchase_result<public> := enum:
    Purchased
    AlreadyOwned
    InsufficientFunds
    PurchasedButNotApplied      # do not undo the purchase when only a later step fails

# A class that accepts purchases. Call OnBuyPressed from the buy button code
shop<public> := class:
    Price<public>:int = 30
    var Gold:int = 100
    var Owned:[]int = array{}

    Purchase<public>(ItemID:int):purchase_result =
        if (Owned.Find[ItemID]):
            return purchase_result.AlreadyOwned
        if (Gold < Price):
            return purchase_result.InsufficientFunds
        set Gold -= Price
        set Owned += array{ItemID}
        if (TryApply[ItemID]):
            purchase_result.Purchased
        else:
            purchase_result.PurchasedButNotApplied

    # A later step (equipping and so on). Here it only returns success or failure
    TryApply<public>(ItemID:int)<decides><transacts>:void =
        ItemID >= 0

    # Caller: branch the display per reason
    OnBuyPressed<public>(ItemID:int):void =
        case (Purchase(ItemID)):
            purchase_result.Purchased => Print("purchased")
            purchase_result.AlreadyOwned => Print("already owned")
            purchase_result.InsufficientFunds => Print("not enough gold")
            purchase_result.PurchasedButNotApplied => Print("purchased, but could not equip")
```
(type-checked, v44.00)

### 2. Return staged initialization as a result and judge with `GetSuccess[]`
```verse
using { /Verse.org/Simulation }

# Why the setup failed
setup_error<public> := enum:
    NoPlayers
    TooManyPlayers

# A class that sets up the round. Call StartRound from the code that starts the round
round_setup<public> := class:
    MaxPlayers<public>:int = 8

    # Returns the first player on success, or the reason on failure. Values are made with MakeSuccess / MakeError
    Initialize<public>(Players:[]player):result(player, setup_error) =
        if (Players.Length > MaxPlayers):
            return MakeError(setup_error.TooManyPlayers)
        if (First := Players[0]):
            MakeSuccess(First)
        else:
            MakeError(setup_error.NoPlayers)

    # Caller: take the success value with GetSuccess[] and the reason with GetError[]
    StartRound<public>(Players:[]player):void =
        Setup := Initialize(Players)
        if (Leader := Setup.GetSuccess[]):
            Print("start")
        else if (Reason := Setup.GetError[]):
            case (Reason):
                setup_error.NoPlayers => Print("no players")
                setup_error.TooManyPlayers => Print("too many players")
```
(type-checked, v44.00)
You can also make a `result` a failable expression with `not R.GetError[]`, but that is a double negative, so use `GetSuccess[]`.
- `result(s, e)` is an `<internal>` interface and cannot be implemented yourself. Make values with `MakeSuccess(X)` (type `result(s, false)`) and `MakeError(E)` (`result(false, e)`).
- More standard APIs return result. In v43 the return value of `agent_group.AddMember` / `RemoveMember` changed to `result(void, ...)` (previously `result(comparable, ...)`; code that only receives it needs no fix; -> [Verse API migration when updating UEFN versions](VersionMigration.md)). For operations that need no success value, standardize on `result(void, error type)`.

### 3. Unset is an option
`var Limit:?int = false`. Do not use special values (0, -1).

### 4. Create per-player state in one place on join; make lookup a failable expression
Let `State[Player]` fail and handle it on the caller's side. Do not create a default on each lookup.

### 5. Declare required dependencies with a dummy initializer + `or Err()` (optional)
```verse
var Manager:manager_component = manager_component{Entity := entity{}}
OnBegin():void =
    set Manager = Entity.GetComponent[manager_component] or Err("manager_component is missing")
```
It saves the effort of unwrapping an option, but unlike failure, `Err` is a runtime error that can be neither rolled back nor caught (the digest says "Halts the Verse runtime"). Use it carefully in production, and if you do, make the cause traceable through the message. Calling it inside a spawned task does not end only that task: in v44.10 sessions, the caller and another task spawned earlier from the same device also stopped, without running their `defer` (section 10 of [Concurrency rules](ConcurrencyRules.md)).
- In v43, "references to previously declared `<final>`, non-`@editable` fields" became writable in initializers, but the only functions callable in an initializer are `<converges>` ones, and runtime lookups such as `GetComponent[...]` cannot be written. This dummy initializer is still needed in v43 (-> [Class initialization](ClassInitialization.md)).

### 6. Three-way results with `<decides>` + `?t`
`F()<decides>:?t` distinguishes "failed, for example on bad input", "processing completed but nothing matched (an empty option)" and "has a value". Use it when an enum is overkill.

An example combined with 3, "unset is an option":
```verse
using { /Verse.org/Simulation }

# A class holding the time limit and records. Call Describe and Report from the round code
round_rules<public> := class:
    # Unset is an option (do not make 0 or -1 a special value)
    var Limit:?int = false
    var BestTimes:[player]int = map{}

    SetLimit<public>(Seconds:int):void =
        set Limit = option{Seconds}

    Describe<public>():string =
        if (Seconds := Limit?):
            "limit {Seconds} s"
        else:
            "no limit"

    # Three outcomes: fails if the target is invalid, an empty option if there is no record, otherwise the value
    LookUp<public>(Player:player)<decides><transacts>:?int =
        Player.IsActive[]
        if (Best := BestTimes[Player]):
            option{Best}
        else:
            false

    # Caller: separate failure, empty and value
    Report<public>(Player:player):void =
        if (Found := LookUp[Player]):
            if (Best := Found?):
                Print("best {Best} s")
            else:
                Print("no record")
        else:
            Print("the player is gone")
```
(type-checked, v44.00)

## Anti-patterns
- Returning only "success/failure" with a two-valued logic and making the UI guess the reason.
- "Create if missing" inside a lookup function (exception: the save-data Get -> [Reading, writing and changing the schema of save data](SaveDataPatterns.md)).

## Related
- [Reading, writing and changing the schema of save data](SaveDataPatterns.md)
- [Class initialization](ClassInitialization.md)
- [Verse API migration when updating UEFN versions](VersionMigration.md)
- [Small idioms for failable expressions](FailableIdioms.md)
