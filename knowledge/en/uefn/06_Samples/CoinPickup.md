# Collect coins on touch and respawn them

> Summary: Use this when you place coins on a course or map, count them per player, and bring a collected coin back after a while.
> Applies to: UEFN v44.10 | Confidence: Unverified (the code is type-checked only; not run in UEFN)

## Problem / Background
If every coin keeps its own count, you never get a total per player. And if a taken coin stays in place, one coin can be counted again and again.

## Solution
### Sample
(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Verse }
using { /Fortnite.com/Playspaces }
using { /UnrealEngine.com/Temporary/Diagnostics }

# One on the parent entity of the coins. Counts how many coins each agent has
coin_bank_component<public> := class<final_super>(component):
    var Coins<private>:[agent]int = map{}
    var Subscriptions<private>:[]cancelable = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            set Subscriptions = array{Playspace.PlayerRemovedEvent().Subscribe(Forget)}

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        set Coins = map{}
        (super:)OnEndSimulation()

    # Called by a coin. Returns the count after adding
    Add<public>(Agent:agent, Amount:int):int =
        NewTotal := GetCoins(Agent) + Amount
        if (set Coins[Agent] = NewTotal) {}
        NewTotal

    GetCoins<public>(Agent:agent)<transacts>:int =
        Coins[Agent] or 0

    # Rebuild the map without the player who left
    Forget<private>(Leaving:player):void =
        var Rest:[agent]int = map{}
        for (Agent -> Count : Coins, Agent <> Leaving):
            if (set Rest[Agent] = Count) {}
        set Coins = Rest

# Attach to the entity of one coin
coin_component<public> := class<final_super>(component):
    @editable
    Value<public>:int = 1

    @editable
    RespawnSeconds<public>:float = 10.0

    OnSimulate<override>()<suspends>:void =
        if:
            Mesh := Entity.GetComponent[mesh_component]
            Parent := Entity.GetParent[]
            Bank := Parent.GetComponent[coin_bank_component]
        then:
            loop:
                Other := Mesh.EntityEnteredEvent.Await()
                if (Agent := Other.GetComponent[possessable_component].Agent?):
                    Total := Bank.Add(Agent, Value)
                    Print("Coins: {Total}")
                    # Hide the mesh and its overlap while the coin cannot be taken
                    set Mesh.Visible = false
                    set Mesh.Queryable = false
                    defer:
                        set Mesh.Visible = true
                        set Mesh.Queryable = true
                    Sleep(RespawnSeconds)
```

### How it flows
1. `coin_component` waits with `Await` for something to overlap its mesh.
2. If it is a player's body, it asks the parent's `coin_bank_component` to add to that agent.
3. It hides the mesh and turns off its overlap, waits `RespawnSeconds`, restores both, and goes back to step 1.
4. The bank removes a player's entry on `PlayerRemovedEvent`.

There are two components because there are two jobs with different scope. Disappearing and coming back happens per coin, while "who has how many" is one fact shared by all coins. If each coin kept its own count, you would have one ledger per coin and no total.

### Explanation
#### Key the count by the person, not the body
```verse
# fragment
    var Coins<private>:[agent]int = map{}
```
An `agent` is the person; the character entity is only the current body. A respawn gives the player a new body, so a body key would restart the count at zero after an elimination. Anything that follows the player, such as currency or score, is keyed by `agent`. That is why the code walks from the overlapping entity to `Agent?` on its `possessable_component`.

#### Put the three prerequisites in one if
```verse
# fragment
        if:
            Mesh := Entity.GetComponent[mesh_component]
            Parent := Entity.GetParent[]
            Bank := Parent.GetComponent[coin_bank_component]
        then:
```
Whichever one is missing, the outcome is the same (this coin does nothing), so they are listed flat instead of nested, and later lines use earlier bindings. The flip side is that a placement mistake raises no error; you just get a dead coin. While debugging, split the `if` and `Print` in each `else`.

#### Avoid double pickup by simply not waiting
```verse
# fragment
            loop:
                Other := Mesh.EntityEnteredEvent.Await()
```
With `Subscribe` you would need your own "already taken" flag. In an `Await` loop, nobody is waiting for the next overlap while the coin sleeps, so no flag is needed. Nothing suspends between `Await` returning and `Sleep`, so a second player cannot be processed in between.

`Await` only receives notifications sent after it starts waiting ([event semantics](../01_VerseLanguage/EventAndTaskSemantics.md)). Dropping them is useful here, but do not use this shape for notifications you must not lose.

The `loop` lives in `OnSimulate`, so it is canceled when the component's simulation ends. Only the bank, which uses `Subscribe`, needs unsubscribe code.

#### Keep the entity, switch off only look and overlap
```verse
# fragment
                    set Mesh.Visible = false
                    set Mesh.Queryable = false
```
The coin has to come back, so the entity stays in the scene: removing it would stop the very `OnSimulate` that is waiting to restore it. Turning off only `Visible` leaves an invisible coin that can still be hit. Turning off `Queryable` also stops the enter and exit events, so these two lines always go together.

The two lines that restore the coin are in a `defer`, so it is not left hidden if the simulation ends during the `Sleep` ([defer](../../verse-language/defer.md)).

#### Treat map access as expressions that can fail
```verse
# fragment
        NewTotal := GetCoins(Agent) + Amount
        if (set Coins[Agent] = NewTotal) {}
        NewTotal
```
`set Coins[Agent] = …` can fail, so it needs a failure context such as `if` (outside one it is error V3512; see [map](../../verse-language/map.md)). Reading `Coins[Agent]` fails for someone who has no entry, so the `or 0` in `GetCoins` defines the default in one place.

`Add` returns the new count, so the caller can show it without reading again. `Add` has no effect specifier, which means it cannot be called from an `if` condition or a `<decides>` function. Add `<transacts>` if you ever need it there.

#### Drop a leaver by rebuilding from the ones who stay
```verse
# fragment
        for (Agent -> Count : Coins, Agent <> Leaving):
            if (set Rest[Agent] = Count) {}
```
Nothing happens for the leaver's row, so the test belongs in the `for` clause. The event passes `Leaving` as a `player` while the map is keyed by `agent`; `player` is a subtype of `agent`, so `<>` compares them without a cast.

### How to place it
1. Create an empty entity (for example `Coins`) and add `coin_bank_component`.
2. Under it, create a coin entity with `mesh_component` and `coin_component`.
3. Use a mesh whose collision profile is an overlap profile.
4. Set `Value` (worth of one coin) and `RespawnSeconds`.
5. Keep each coin a direct child of the bank, because the code only looks one level up with `GetParent`.

### Variations
#### One-time coins
Remove the `defer` block that restores the coin and the `Sleep`, and remove the entity instead.

```verse
# fragment (after printing Total)
Entity.RemoveFromParent()
```

#### Read the count from another mechanism
Call `Bank.GetCoins(Agent)` from a component under the same parent. To pay with coins, add a check-and-subtract function to the bank (same shape as `TrySpend` in [ItemShop](ItemShop.md)).

## Anti-patterns
- Using the standard cube as a pickup area pushes players out. Use an overlap mesh ([VolumeZoneDesign](../02_SceneGraphDesign/VolumeZoneDesign.md)).
- What happens when a player is still overlapping at the moment of respawn is not verified in UEFN.
- The count is not saved. For persistence, see [SaveDataPatterns](../01_VerseLanguage/SaveDataPatterns.md).

Verification: the sample and fragments are type-checked on v44.10. Behavior in UEFN is unverified.

## Related
- [Volume and zone design](../02_SceneGraphDesign/VolumeZoneDesign.md)
- [Cleanup on player leave](../04_Gameplay_Platform/PlayerLeaveCleanup.md)
- [Buy with coins](ItemShop.md)
