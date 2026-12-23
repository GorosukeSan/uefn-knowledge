# Capture a zone by staying inside it

> Summary: For territory capture. While only one team is inside, progress builds up, and when it is full the zone belongs to that team.
> Applies to: UEFN v44.10 | Confidence: Unverified (the code is type-checked only; not run in UEFN)

## Problem / Background
A capture zone has to know who is inside, handle contested states, and not keep counting players who have left or been eliminated.

## Solution
### Sample
(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Playspaces }
using { /Fortnite.com/Teams }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Attach to the same entity as the zone mesh
capture_zone_component<public> := class<final_super>(component):

    # Seconds needed to capture
    @editable
    var CaptureSeconds<public>:float = 10.0

    TickSeconds:float = 0.25

    CapturedSignal:event(team) = event(team){}

    var Occupants:[]entity = array{}
    var OwnerTeam:?team = false
    var ChallengerTeam:?team = false
    var Progress:float = 0.0
    var Subscriptions:[]cancelable = array{}

    # Signals when a team captures the zone
    CapturedEvent<public>():listenable(team) =
        CapturedSignal

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Mesh := Entity.GetComponent[mesh_component]):
            set Subscriptions = array:
                Mesh.EntityEnteredEvent.Subscribe(OnEntered)
                Mesh.EntityExitedEvent.Subscribe(OnExited)

    OnSimulate<override>()<suspends>:void =
        var LastTime:float = GetSimulationElapsedTime()
        loop:
            Sleep(TickSeconds)
            Now := GetSimulationElapsedTime()
            Step(Now - LastTime)
            set LastTime = Now

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        set Occupants = array{}
        set OwnerTeam = false
        set ChallengerTeam = false
        set Progress = 0.0
        (super:)OnEndSimulation()

    OnEntered(Other:entity):void =
        if (Agent := Other.GetComponent[possessable_component].Agent?, not Occupants.Find[Other]):
            set Occupants += array{Other}

    OnExited(Other:entity):void =
        set Occupants = for (Body : Occupants, Body <> Other):
            Body

    # Returns the team only when exactly one team is inside. Old bodies from before a respawn do not count
    GetSoleTeam()<transacts><decides>:team =
        Collection := Entity.GetPlayspaceForEntity[].GetTeamCollection()
        var Teams:[]team = array{}
        for:
            Body : Occupants
            Agent := Body.GetComponent[possessable_component].Agent?
            Character := Agent.GetFortCharacter[]
            Character.IsActive[]
            Character.GetEntity[] = Body
            Team := Collection.GetTeam[Agent]
            not Teams.Find[Team]
        do:
            set Teams += array{Team}
        Teams.Length = 1
        Teams[0]

    Step(DeltaSeconds:float):void =
        # Drop bodies that left the scene, even without an exit event
        set Occupants = for (Body : Occupants, Body.IsInScene[]):
            Body
        if (Team := GetSoleTeam[]):
            Advance(Team, DeltaSeconds)

    Advance(Team:team, DeltaSeconds:float):void =
        if (OwnerTeam? = Team):
            set Progress = 0.0
        else:
            # Start over when a different team takes over
            if (not ChallengerTeam? = Team):
                set ChallengerTeam = option{Team}
                set Progress = 0.0
            set Progress += DeltaSeconds / CaptureSeconds
            if (Progress >= 1.0):
                set OwnerTeam = option{Team}
                set ChallengerTeam = false
                set Progress = 0.0
                CapturedSignal.Signal(Team)
```

### How it flows
1. Enter and exit events of the zone mesh keep the bodies (character entities) inside in `Occupants`.
2. Every 0.25 seconds `Step` runs, and `GetSoleTeam` checks whether exactly one team is inside.
3. With exactly one team, `Advance` adds progress, and after `CaptureSeconds` worth it signals `CapturedEvent`.

The enter and exit events only remember who is there; every judgement starts from `Step`. Judging on each event would need the same check on entering, leaving, elimination and the passing of time, and forgetting any one of them would leave the zone out of step.

### Explanation
#### Express "only one team" as a function that can fail
```verse
# fragment
    GetSoleTeam()<transacts><decides>:team =
```
The answer is either "this team" or "nobody", so instead of returning a `logic` and a team separately, the function is `<decides>` and fails. The caller writes `if (Team := GetSoleTeam[]):` and can never use a team by mistake when there is none.

`<transacts>` is needed too, because the function writes to the local `Teams` and is called from an `if` condition. With `<decides>` alone it stays no_rollback, and calling it in an `if` condition is error V3512 ([decides](../../verse-language/decides.md)).

In the last two lines, `Teams.Length = 1` is the condition and `Teams[0]` is the return value. Zero teams and two teams both make the whole function fail on that one line.

#### List the counting rules as for conditions
```verse
# fragment
        for:
            Body : Occupants
            Agent := Body.GetComponent[possessable_component].Agent?
            Character := Agent.GetFortCharacter[]
            Character.IsActive[]
            Character.GetEntity[] = Body
            Team := Collection.GetTeam[Agent]
            not Teams.Find[Team]
        do:
            set Teams += array{Team}
```
The lines under `for:` are conditions tried from top to bottom. A body that fails any of them is skipped and the loop moves on; the function itself does not fail. It means the same as six nested `if`s, written flat.

`not Teams.Find[Team]` lets through only teams not yet counted. What `do:` added is visible to the conditions of the next iteration, so a second player of the same team drops out here.

There is also a reason the write sits in `do:`. The conditions are a failure context, and a `set` made in a failing iteration is rolled back. Keeping "conditions only check, `do:` only writes" means you never have to work out what survives ([for](../../verse-language/for.md)).

Whether something goes in the conditions or in an `if` inside `do:` is decided by whether anything happens to the rejected element. Here nothing does, so the check sits in the conditions and `do:` is skipped entirely. If, say, rejected bodies had to glow, you would split them with `if` / `else` inside `do:`.

#### Do not merge the owner check with the challenger check
```verse
# fragment
        if (OwnerTeam? = Team):
            set Progress = 0.0
        else:
            # Start over when a different team takes over
            if (not ChallengerTeam? = Team):
```
`OwnerTeam?` fails when there is no owner yet. "No owner" and "owned by another team" both mean the capture should advance, so one condition sends both to the same `else`.

The inner `if` cannot be merged with the outer one. The reset when the challenger changes would then be tied to the same condition as the progress added every step. The reset happens only on a change while the addition happens every time, so the `if` stands alone and the addition is outside it.

#### Remember bodies, not people
`Occupants` is `[]entity` rather than `[]agent` because of respawns. An `agent` stays the same person after being eliminated, but the body entity is replaced on respawn. With `agent`, someone eliminated inside the zone who respawned far away would still count as inside.

That is why `Character.GetEntity[] = Body` checks that the remembered body is that person's current one. Entities are distinct from each other, so `=` and `Find` compare them directly.

#### Remove from an array by rebuilding what stays
```verse
# fragment
        set Occupants = for (Body : Occupants, Body <> Other):
            Body
```
A `for` is an expression that returns an array of the body values. Make the condition "what stays" and the result is the new array. Compared with finding an index and calling `RemoveElement`, there is no "not found" branch, and duplicates are all removed.

`Step` uses the same shape to drop bodies that left the scene, in case the exit event never came.

#### Add the seconds that passed, not the seconds waited
```verse
# fragment
            Sleep(TickSeconds)
            Now := GetSimulationElapsedTime()
            Step(Now - LastTime)
```
`Sleep(0.25)` returns on an update after 0.25 seconds, not exactly at 0.25. Adding `TickSeconds` each time would make capturing that much slower. Adding the difference from the previous check finishes in `CaptureSeconds` even when the interval wobbles, and changing `TickSeconds` does not change the speed.

#### Put the loop in OnSimulate
The `loop` is written in `OnSimulate` rather than started with `spawn` so that it stops with the component. Work started with `spawn` keeps running independently of the component, and you would have to build the stop yourself.

`Subscribe`, on the other hand, is not undone automatically. The returned `cancelable` values are kept in `Subscriptions` and cancelled in `OnEndSimulation` ([subscription lifetime](../01_VerseLanguage/SubscriptionLifecycle.md)).

#### Expose only a listenable
```verse
# fragment
    CapturedSignal:event(team) = event(team){}
```
```verse
# fragment
    CapturedEvent<public>():listenable(team) =
        CapturedSignal
```
Publishing the `event` itself would let outside code call `Signal` and announce a capture that never happened. A `listenable` can only be awaited or subscribed to, so only that is public.

Flag colors and sounds go on the receiving side of this event, so you can change the look without touching the capture rules.

#### The rule is about team count, not headcount
Progress stops while two or more teams are inside. A design based on the difference in numbers lets the larger side capture even with opponents still present. Decide up front: team count for a standoff, headcount for a push; then switching is a matter of replacing `GetSoleTeam`.

### How to place it
1. Create an entity and give it a mesh for the area (with an overlap collision profile).
2. Add `capture_zone_component` to the same entity.
3. Set `CaptureSeconds`.
4. Subscribe to `CapturedEvent` from another component for effects.

### Variations
#### Lose progress when leaving
```verse
# fragment: replaces Step; progress slowly decays when the zone is empty or contested
    Step(DeltaSeconds:float):void =
        # Drop bodies that left the scene, even without an exit event
        set Occupants = for (Body : Occupants, Body.IsInScene[]):
            Body
        if (Team := GetSoleTeam[]):
            Advance(Team, DeltaSeconds)
        else if (Progress > 0.0):
            set Progress = Max(0.0, Progress - DeltaSeconds / CaptureSeconds)
```
While nobody is capturing, progress goes back at the same speed.

#### Decide the winner by holding time
```verse
# fragment: add to the class and call it inside OnSimulate (points while holding the zone)
    var HoldSeconds:[team]float = map{}

    CountHold(DeltaSeconds:float):void =
        if (Team := OwnerTeam?, set HoldSeconds[Team] = (HoldSeconds[Team] or 0.0) + DeltaSeconds) {}
```
Call `CountHold(Now - LastTime)` on the line after `Step(Now - LastTime)` and the owner team accumulates time.

## Anti-patterns
- Using a mesh without checking its collision setting. Events may not arrive or people may be pushed out. See [area detection design](../02_SceneGraphDesign/VolumeZoneDesign.md).
- Placing spawn points inside the zone. Players who are inside from the start produce no enter event.

Verification: the sample and fragments are type-checked on v44.10. Behavior in UEFN is unverified.

## Related
- [Area detection design](../02_SceneGraphDesign/VolumeZoneDesign.md)
- [Cleaning up after players leave](../04_Gameplay_Platform/PlayerLeaveCleanup.md)
