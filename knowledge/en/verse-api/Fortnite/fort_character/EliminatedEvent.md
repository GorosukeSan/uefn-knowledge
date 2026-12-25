# fort_character.EliminatedEvent

> Summary: Fires when this character is eliminated. Use it for elimination scores, for deciding who is out, or as the start of waiting for a respawn.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Characters`

## Declaration
```verse
# Signaled when this `fort_character` is eliminated from the match.
EliminatedEvent<public>():listenable(elimination_result)
```

## How to use it
Subscribe on the character that may be eliminated. To credit the attacker, follow `EliminatingCharacter` in the `elimination_result` you receive.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Fortnite.com/Game }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# Awards a point for eliminating someone else
elimination_score_device := class(creative_device):
    @editable
    ScoreManager:score_manager_device = score_manager_device{}

    OnBegin<override>()<suspends>:void =
        for:
            Player : GetPlayspace().GetPlayers()
            Character := Player.GetFortCharacter[]
        do:
            Character.EliminatedEvent().Subscribe(OnEliminated)

    OnEliminated(Result:elimination_result):void =
        if:
            Attacker := Result.EliminatingCharacter?
            Attacker <> Result.EliminatedCharacter
            AttackerAgent := Attacker.GetAgent[]
        then:
            ScoreManager.Activate(AttackerAgent)
        else:
            Print("Eliminated without an opponent, such as by the environment")
```

`EliminatingCharacter` is a `?fort_character` and is empty when no character did it, such as environmental damage. A value does not always mean an opponent, though: on v44.00 it was also set when the character's own `Damage(10000.0)` caused the elimination. That is why the condition also requires it to differ from the eliminated character.

## Subscribe once per person
The `fort_character` and its subscriptions survive a respawn. If you add a subscription on every spawn, one elimination calls your function several times. If your design subscribes on spawn, `Cancel` the previous `cancelable` first.

The example watches only those present at the start. Add later arrivals through `PlayerAddedEvent` on [fort_playspace](../fort_playspace/README.md). [Bonus points for an elimination streak](../../../uefn/06_Samples/EliminationStreak.md) is a complete version with joining and leaving.

## Leave the eliminated body alone
After the event `IsActive[]` fails, and most operations on the body silently have no effect. Heal or move the player after the respawn ([how to wait](IsActive.md)). In a v44.00 test the player was back within 6 seconds.

## Related
- [elimination_result](../elimination_result/README.md)
- [Elimination, respawn and end conditions](../../../uefn/04_Gameplay_Platform/EliminationRespawnAndEndCondition.md)
