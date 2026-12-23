# Return to the last standing spot after falling

> Summary: For putting a player who falls off a platform straight back, without eliminating them.
> Applies to: UEFN v44.10 | Confidence: Unverified (the code is type-checked only; not run in UEFN)

## Problem / Background

If players are eliminated by fall damage and then respawned, there is a wait, and you also have to think about their inventory.

## Solution

### Sample
(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Playspaces }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

# Returns players who fall below this entity to the last place they stood
fall_reset_component<public> := class<final_super>(component):
    # Interval between position checks (seconds)
    @editable
    CheckSeconds:float = 0.2

    # Per player: the last place they stood on the ground
    var SafeSpots:[player]transform = map{}
    var Subscriptions:[]cancelable = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            set Subscriptions = array{Playspace.PlayerRemovedEvent().Subscribe(Forget)}

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        set SafeSpots = map{}
        (super:)OnEndSimulation()

    OnSimulate<override>()<suspends>:void =
        loop:
            Sleep(CheckSeconds)
            if (Playspace := Entity.GetPlayspaceForEntity[]):
                for (Player : Playspace.GetPlayers()):
                    Check(Player)

    Check(Player:player):void =
        if:
            Character := Player.GetFortCharacter[]
            Character.IsActive[]
            Body := Character.GetEntity[]
        then:
            Current := Body.GetGlobalTransform()
            FallLine := Entity.GetGlobalTransform().Translation.Up
            if (Current.Translation.Up < FallLine):
                if (Spot := SafeSpots[Player], Character.TeleportTo[Spot.Translation, Spot.Rotation]) {}
            else if (Character.IsOnGround[]):
                if (set SafeSpots[Player] = Current) {}

    Forget(Player:player):void =
        var Kept:[player]transform = map{}
        for (Key -> Value : SafeSpots, Key <> Player):
            if (set Kept[Key] = Value) {}
        set SafeSpots = Kept
```

### How it flows
1. In `OnSimulate`, `Check` runs for every player at a fixed interval.
2. Below the fall line, `TeleportTo` returns the player to the remembered place.
3. Above it and standing on the ground, that place is remembered anew.
4. The record of a player who leaves is dropped on the leave notice.

The position is checked before elimination can happen. Remembering and returning both live in `Check`, so the rule for "what counts as a safe place" is in one spot.

### Explanation
#### Only check players with a usable body
```verse
# fragment
        if:
            Character := Player.GetFortCharacter[]
            Character.IsActive[]
            Body := Character.GetEntity[]
        then:
```
Unless all three succeed there is no point reading a position, and every failure means the same thing: do nothing. So they are listed in one `if:` rather than nested. The later lines use `Character` bound by the first.

`IsActive[]` keeps out the old body of an eliminated player. `GetFortCharacter[]` and `GetEntity[]` can still succeed during that time ([PlayerEntity](../02_SceneGraphDesign/PlayerEntity.md)).

#### Keep the fall case and the record case apart
```verse
# fragment
            if (Current.Translation.Up < FallLine):
                if (Spot := SafeSpots[Player], Character.TeleportTo[Spot.Translation, Spot.Rotation]) {}
            else if (Character.IsOnGround[]):
                if (set SafeSpots[Player] = Current) {}
```
The outer condition asks only "below the line?". Folding "is there a remembered place?" into it would send a player who is below the line but has no record into the `else if`, where ground below the line gets remembered as safe. The reason for failing changes what happens next, so the blocks stay nested.

Inside, looking up the place and moving are joined, because a failure of either is simply retried at the next check ([if](../../verse-language/if.md)).

#### Update the place only while on the ground
With `IsOnGround[]` as the condition, positions in mid-jump or mid-fall are never recorded. The whole `transform` is kept, so the facing direction comes back too.

`SafeSpots` is keyed by `player`. Respawning gives a new body, and the remembered place still applies. A player who leaves is removed in `Forget` by copying the others into a new map ([map](../../verse-language/map.md)).

#### Fetch the player list every time
The `loop` in `OnSimulate` calls `GetPlayers()` on each pass. Late joiners are covered from the next pass without subscribing to a join notice. Because the `loop` is written directly in `OnSimulate`, it stops when the component ends. A shorter `CheckSeconds` returns players sooner and checks more often.

### How to place it

1. Place an entity at the fall line height and add `fall_reset_component`.
2. Put it below the lowest platform and above the ground players would land on. If that ground is higher than the line, the landing spot gets recorded and players are not returned to the platform.
3. Set `CheckSeconds` to change the check interval.

### Variations

#### Always return to the same place

Put one marker child entity under this component's entity and use its position instead.

```verse
# fragment
if (Marker := Entity.GetEntities()[0]):
    Goal := Marker.GetGlobalTransform()
    if (Character.TeleportTo[Goal.Translation, Goal.Rotation]) {}
```

#### Count falls

Count only successful returns. Add `Falls` as `[player]int` and remove entries in `Forget`. The counting `set` goes inside rather than into the move condition, so the move stands even if counting fails.

```verse
# fragment
if (Spot := SafeSpots[Player], Character.TeleportTo[Spot.Translation, Spot.Rotation]):
    if (set Falls[Player] = (Falls[Player] or 0) + 1) {}
```

#### Return to a fixed point per section

For respawning after elimination, use [CheckpointRespawn](CheckpointRespawn.md).

## Anti-patterns

- The recorded place is the last ground contact, so it can be the very edge of a platform or the top of a moving one. If players fall again right away, return them to a fixed point.
- Falling momentum can carry over. The short stasis in section 2 of [TeleportAndStasis](../04_Gameplay_Platform/TeleportAndStasis.md) stops it.
- `TeleportTo` can fail. The player is tried again at the next check.

Verification: the sample is type-checked on v44.10. Behavior in UEFN and the fragments are unverified.

## Related
[TeleportAndStasis](../04_Gameplay_Platform/TeleportAndStasis.md) / [CheckpointRespawn](CheckpointRespawn.md) / [MovingPlatform](MovingPlatform.md)
