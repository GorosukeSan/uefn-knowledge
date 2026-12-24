# ability_effect_component
> Summary: The component on an effect entity that handles its beginning, end and cancellation. Write the effect itself in a derived class.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Abilities`

## How to use it
An effect that lasts five seconds and stops early only when the user cancels it.

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/Abilities }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# The reason used when the player stops it
player_stop := class(cancel_reason){}

glow_effect_component := class<final_super>(ability_effect_component):
    @editable
    Lifetime:float = 5.0

    OnSimulate<override>()<suspends>:void =
        Sleep(Lifetime)
        EndUse(false)

    CanCancel<override>(Reason:cancel_reason)<transacts><decides>:void =
        player_stop[Reason]

    OnBeginUse<override>()<transacts>:void =
        Print("Started glowing")

    OnEndUse<override>(Reason:?cancel_reason)<transacts>:void =
        # Restore everything here, however it ends
        Print("Restored")
```

Call `EndUse(false)` to end the effect yourself, for example when time runs out. To stop it from outside, use `Cancel[Reason]`, which fails if `CanCancel` refuses.

## Behavior and notes
### Order of calls
Using the ability calls `OnBeginUse`. Cancelling calls `CanCancel`, then `OnEndUse(Reason)`. Ending with `EndUse(false)` passes `false` as the reason. When the effect entity was removed with `RemoveFromParent`, `OnEndUse` was called with a reason too (v44.00).

Every way of ending goes through `OnEndUse`, so put all cleanup there: restoring the speed, removing visuals and so on.

### When nothing is called
If you attached your component and nothing happens, the default one is still on the entity. See [ability_effect](../ability_effect/README.md) for how to remove it first.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4130}
# Guaranteed Ability component on Ability prefab entities. Handles Ability lifecycle.
ability_effect_component<native><public> := class<final_super>(component):
    OnBeginUse<native_callable><protected>()<transacts>:void = external {}

    OnEndUse<native><protected>(Reason:?cancel_reason)<transacts>:void

    EndUse<final><native_callable><protected>(Reason:?cancel_reason)<transacts>:void = external {}

    Cancel<final><public>(Reason:cancel_reason)<transacts><decides>:void = external {}

    CanCancel<native_callable><protected>(Reason:cancel_reason)<transacts><decides>:void = external {}

    var<protected> Context<native><public>:?ability_context = external {}

    var<protected> Ability<native><public>:?ability(ability_context, ability_effect) = external {}
```

- `@available {MinUploadedAtFNVersion := 4130}` (usable in projects uploaded with v41.30 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Context` | `?ability_context` | Data passed on activation. `false` if not activated. |
| `Ability` | `?ability(ability_context, ability_effect)` | The ability that created this effect. |

## Functions
| Function | Description |
| --- | --- |
| `OnBeginUse` | Called when the effect begins. Override it. |
| `OnEndUse` | Called with the reason when the effect ends. Override it. |
| `EndUse` | Ends the effect. Call it inside the derived class. |
| `Cancel` | Stops the effect from outside with a reason. Fails if refused. |
| `CanCancel` | Succeeds if cancelling is allowed. Override it with your conditions. |

## Related
- [Building an ability](../../../uefn/02_SceneGraphDesign/AbilityEffects.md)
