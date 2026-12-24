# fort_strafe_component

> Summary: The component that keeps the body facing the camera direction, or a chosen target, while moving.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Characters`

## When to use it
Use it to keep a player facing the opponent in a boss fight or duel (target lock), or, by turning it off, to make characters face the way they move.

| What you want | How |
| --- | --- |
| Face the camera direction (standard) | Leave it as it is |
| Keep facing a target | `SetTargetLock(option{Target})` |
| Face the movement direction | `Disable()` |

## How to use it
This keeps the body facing a boss for the length of the fight. The `defer` always releases the lock, so it does not outlast the fight.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Body is the player's character entity. Signal FightEnded when the boss fight is over
LockOnBoss<public>(Body:entity, Boss:entity, FightEnded:event())<suspends>:void =
    if (Strafe := Body.GetComponent[fort_strafe_component]):
        Strafe.SetTargetLock(option{Boss})
        defer:
            Strafe.SetTargetLock(false)
        FightEnded.Await()
```

## Behavior and notes
- Pass an `entity`, not an `agent`. For another player, use the one from `GetFortCharacter[].GetEntity[]`. According to the digest, the target needs a `transform_component`.
- It turns the body. To turn the camera toward the target as well, combine it with a [Scene Graph camera](../../../uefn/03_UI_Presentation/SceneGraphCamera.md).
- The component was added in v44.00. Problems while gliding and with targets that are too far away were fixed in v44.10.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# Without this component, characters rotate toward their movement direction. When enabled, a possessed character faces its owner's camera direction, or a valid TargetLock when one is set.
fort_strafe_component<native><public> := class<final_super><epic_internal>(component, enableable):
    @editable
    # When set to an entity with a transform_component, faces that entity while strafing. Otherwise, uses the owner's camera direction if possessed.
    var<private> TargetLock<native><public>:?entity = external {}

    SetTargetLock<native><public>(NewTargetLock:?entity)<transacts>:void

    Enable<native><override>():void

    Disable<native><override>():void

    IsEnabled<native><override>()<transacts><decides>:void
```

- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `TargetLock` `@editable` | `?entity` | The target to face. `false` follows the camera direction. |

## Functions
| Function | Description |
| --- | --- |
| `SetTargetLock` | Sets the target to face. Pass `false` to release it. |
| `Enable` | Makes the character face the camera direction or the target. |
| `Disable` | Makes the character face the way it moves. |
| `IsEnabled` | Succeeds while it is enabled. |

## Related
- [fort_strafeable](../fort_strafeable/README.md) (a similar name, but it is about speed multipliers for moving sideways and backward)
- [learn: locking the facing direction](https://learn.gorosuke.net/en/component-docs/character/fort-strafe-component/)
