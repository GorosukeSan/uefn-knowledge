# fort_down_but_not_out_component

> Summary: The component for the downed state, in which a defeated character waits for a teammate's help instead of being eliminated at once.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Characters`

## When to use it
Use it to vary the revive time or the health after a revive per player or per phase of the game. If one setting for the whole island is enough, place a [down_but_not_out_device](../down_but_not_out_device/README.md).

## How to use it
Here each time a character goes down, reviving takes longer, so a long fight puts more pressure on the team.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Spawn this when the round starts. Body is the character's entity
MakeReviveHarder<public>(Body:entity, FirstSeconds:float, AddedSeconds:float)<suspends>:void =
    if (Down := Body.GetComponent[fort_down_but_not_out_component]):
        # A revived character comes back with half health
        Down.SetPercentageHealthAfterRevive(50.0)
        var ReviveSeconds:float = FirstSeconds
        loop:
            Down.SetTimeToRevive(ReviveSeconds)
            Down.EnterDBNOEvent.Await()
            Down.ExitDBNOEvent.Await()
            set ReviveSeconds += AddedSeconds
```

The new time is set after the character leaves the downed state, not during it, so the time does not change while someone is reviving.

## Behavior and notes
- `PercentageHealthAfterRevive` is a number from 0 to 100. Writing `0.5` for "half" restores only 0.5%. The standard is 30 (v44.00).
- `SetRevivable(false)` only prevents reviving. `Disable` removes the downed state itself. With the former, characters still go down and crawl.
- `ExitDBNOEvent` only says that the state ended. To tell a revive from an elimination, use the events of [down_but_not_out_device](../down_but_not_out_device/README.md).
- A player who is eliminated and respawns has a new entity with the standard settings. The function above keeps waiting on the old body, so cancel it and start it again on the new one ([how to reapply](../fort_locomotion_component/README.md)).

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Component encapsulating Down But Not Out settings for a Fortnite character
fort_down_but_not_out_component<native><public> := class<final_super><epic_internal>(component, enableable):
    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Maximum movement speed while in the downed state, in cm/s.
    var<private> MaxSpeed<native><public>:float = external {}

    SetMaxSpeed<native><public>(NewMaxSpeed:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {100.000000}}
    # Percentage of maximum health restored by a successful revive.
    var<private> PercentageHealthAfterRevive<native><public>:float = external {}

    SetPercentageHealthAfterRevive<native><public>(NewPercentageHealthAfterRevive:float)<transacts>:void

    @editable {}
    # Whether the character can be revived by interaction while downed.
    var<private> Revivable<native><public>:logic = external {}

    SetRevivable<native><public>(NewRevivable:logic)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {3600.000000}}
    # Seconds a reviver must hold the revive interaction to complete it.
    var<private> TimeToRevive<native><public>:float = external {}

    SetTimeToRevive<native><public>(NewTimeToRevive:float)<transacts>:void

    EnterDBNOEvent<native><public>:listenable(entity) = external {}

    ExitDBNOEvent<native><public>:listenable(entity) = external {}

    Enable<native><override>():void

    Disable<native><override>():void

    IsEnabled<native><override>()<transacts><decides>:void
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `TimeToRevive` `@editable` | `float` | Seconds a teammate must hold to revive (standard 10). |
| `PercentageHealthAfterRevive` `@editable` | `float` | Health after a revive (percent of maximum, standard 30). |
| `Revivable` `@editable` | `logic` | Whether the character can be revived (standard `true`). |
| `MaxSpeed` `@editable` | `float` | Crawling speed while down (cm/s, standard 168). |
| `EnterDBNOEvent` | `listenable(entity)` | Signaled when the character goes down. |
| `ExitDBNOEvent` | `listenable(entity)` | Signaled when the downed state ends. |

## Functions
| Function | Description |
| --- | --- |
| `SetTimeToRevive` | Sets the revive time (0 to 3600 seconds). |
| `SetPercentageHealthAfterRevive` | Sets the health after a revive (0 to 100). |
| `SetRevivable` | Sets whether the character can be revived. |
| `SetMaxSpeed` | Sets the crawling speed (0 to 10000). |
| `Enable` / `Disable` | Turns the downed state on or off. |
| `IsEnabled` | Succeeds while the downed state is used. |

## Related
- [Eliminations, respawns and end conditions](../../../uefn/04_Gameplay_Platform/EliminationRespawnAndEndCondition.md)
- [learn: downed state and reviving](https://learn.gorosuke.net/en/component-docs/character/fort-down-but-not-out-component/)
