# fort_swim_component

> Summary: The component that sets swimming speed and tells you when a character enters or leaves the water.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Characters`

## When to use it
Use it to speed up travel on an island with a lot of water, or for rules such as "fall in the water and you are out".

## How to use it
This is a breath rule. Staying in the water too long fails, and getting out in time starts the count again.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Returns when the character runs out of breath. Body is the character's entity
WaitForOutOfBreath<public>(Body:entity, BreathSeconds:float)<suspends>:void =
    if (Swim := Body.GetComponent[fort_swim_component]):
        loop:
            Swim.EnterSwimEvent.Await()
            RanOut := race:
                block:
                    Sleep(BreathSeconds)
                    true
                block:
                    Swim.ExitSwimEvent.Await()
                    false
            if (RanOut?):
                return
```

## Behavior and notes
- Changing the running speed does not change swimming. Call `SetSwimSpeed` too if players should be faster in water. The standard is 300, about half the running speed of 550 (v44.00).
- On a character without this component the function above returns at once. Check for the component before linking it to a penalty, or players would be out as soon as the game starts.
- A respawn returns the speed to the standard, and the function above keeps waiting on the old body. Cancel it and start it again on the new one ([how to reapply](../fort_locomotion_component/README.md)).

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Component encapsulating surface water traversal with a dedicated movement speed
fort_swim_component<native><public> := class<final_super><epic_internal>(component, enableable):
    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Maximum speed while swimming, in cm/s.
    var<private> SwimSpeed<native><public>:float = external {}

    SetSwimSpeed<native><public>(NewSwimSpeed:float)<transacts>:void

    EnterSwimEvent<native><public>:listenable(entity) = external {}

    ExitSwimEvent<native><public>:listenable(entity) = external {}

    Enable<native><override>():void

    Disable<native><override>():void

    IsEnabled<native><override>()<transacts><decides>:void
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `SwimSpeed` `@editable` | `float` | Top swimming speed (cm/s, standard 300). |
| `EnterSwimEvent` | `listenable(entity)` | Signaled when swimming starts. |
| `ExitSwimEvent` | `listenable(entity)` | Signaled when swimming ends. |

## Functions
| Function | Description |
| --- | --- |
| `SetSwimSpeed` | Sets the top swimming speed (0 to 10000). |
| `Enable` / `Disable` | Turns swimming on or off. |
| `IsEnabled` | Succeeds while it is enabled. |

## Related
- [fort_locomotion_component](../fort_locomotion_component/README.md)
- [learn: adjusting swimming](https://learn.gorosuke.net/en/component-docs/character/fort-swim-component/)
