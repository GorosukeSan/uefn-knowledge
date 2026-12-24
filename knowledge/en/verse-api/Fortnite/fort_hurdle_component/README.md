# fort_hurdle_component

> Summary: The component for vaulting low obstacles, such as fences, at full running speed.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Characters`

## When to use it
Use it to let runners vault without pressing a button in a hurdle race, or to keep players behind a fence. Climbing higher ledges is in [fort_mantle_component](../fort_mantle_component/README.md).

## How to use it
This turns on automatic vaulting for a race and counts the obstacles cleared.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Returns after Goal obstacles. Body is the runner's entity
RunHurdleRace<public>(Body:entity, Goal:int)<suspends>:void =
    if (Hurdle := Body.GetComponent[fort_hurdle_component]):
        Hurdle.SetAutoHurdle(true)
        defer:
            Hurdle.SetAutoHurdle(false)
        for (Index := 1..Goal):
            Hurdle.HurdleEvent.Await()
```

To add a time limit, `race` it against a `Sleep`. The `defer` restores the setting even when it is cut short.

## Behavior and notes
- On the standard character both `AutoHurdle` and `HurdleOverJumpableObjects` were `false` (v44.00). Set `HurdleOverJumpableObjects` to `true` if characters should also vault things low enough to jump over.
- A runner who is eliminated comes back as a different entity. The function above would keep waiting on the old body, so race it against the respawn.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Component encapsulating traversal over low obstacles at full forward speed
fort_hurdle_component<native><public> := class<final_super><epic_internal>(component, enableable):
    @editable {}
    # Whether the character automatically hurdles.
    var<private> AutoHurdle<native><public>:logic = external {}

    SetAutoHurdle<native><public>(NewAutoHurdle:logic)<transacts>:void

    @editable {}
    # Whether the character can hurdle over low obstacles when they can be jumped over.
    var<private> HurdleOverJumpableObjects<native><public>:logic = external {}

    SetHurdleOverJumpableObjects<native><public>(NewHurdleOverJumpableObjects:logic)<transacts>:void

    HurdleEvent<native><public>:listenable(entity) = external {}

    Enable<native><override>():void

    Disable<native><override>():void

    IsEnabled<native><override>()<transacts><decides>:void
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `AutoHurdle` `@editable` | `logic` | Whether characters vault by themselves (standard `false`). |
| `HurdleOverJumpableObjects` `@editable` | `logic` | Whether they vault things they could jump over (standard `false`). |
| `HurdleEvent` | `listenable(entity)` | Signaled on each vault. |

## Functions
| Function | Description |
| --- | --- |
| `SetAutoHurdle` | Sets automatic vaulting. |
| `SetHurdleOverJumpableObjects` | Sets whether jumpable things are vaulted too. |
| `Enable` / `Disable` | Allows or forbids vaulting. |
| `IsEnabled` | Succeeds while vaulting is allowed. |

## Related
- [fort_mantle_component](../fort_mantle_component/README.md)
- [learn: vaulting obstacles](https://learn.gorosuke.net/en/component-docs/character/fort-hurdle-component/)
