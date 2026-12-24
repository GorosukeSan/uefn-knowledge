# interactable_cooldown

> Summary: The shared cooldown for a [basic_interactable_component](../basic_interactable_component/README.md). After someone succeeds, nobody can use it for a while.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
It fits things that need to recharge, such as a healing fountain or a shared lever. To make only the user wait, choose [interactable_cooldown_per_agent](../interactable_cooldown_per_agent/README.md).

## How to use it
Put it in `Cooldown` on the `basic_interactable_component`. `ExpiredEvent` tells you when it is over, so you can show that the thing is ready again.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Attach next to a basic_interactable_component with Cooldown set, and a light
fountain_component<public> := class<final_super>(component):
    OnSimulate<override>()<suspends>:void =
        if:
            Fountain := Entity.GetComponent[basic_interactable_component]
            Cooldown := Fountain.Cooldown?
            Light := Entity.GetComponent[light_component]
        then:
            loop:
                Fountain.SucceededEvent.Await()
                # Dark while it recharges
                Light.Disable()
                Cooldown.ExpiredEvent.Await()
                Light.Enable()
```

## Behavior and notes
- `Duration` defaults to `0.0`, which does nothing. Set it above 0.
- Changing `Duration` does not affect a cooldown that is already running. Write to `RemainingDuration` to change the current one.
- When the cooldown starts, other people's holds are canceled. If several people can hold at once, one success makes everyone else start over.
- With 5 seconds set, `CanInteract[]` failed right after `Start[]` succeeded and about 4.9 seconds remained (v44.00). You can also read the remaining time with `GetRemainingCooldownDurationAffectingAgent` on [basic_interactable_component](../basic_interactable_component/README.md).

## Declaration
```verse
# Used to set a cooldown when interacted.
interactable_cooldown<native><public> := class<concrete>:
    @editable
    # The number of seconds after a successful interaction, before being able to initiate a subsequent interaction for anyone.
    # This is only used if duration is greater than 0.0. Modifying this does not affect the RemainingDuration.
    # When a cooldown starts on the component all other interactions are canceled.
    var Duration<native><public>:float = external {}

    # The remaining cooldown, in seconds, before new interactions can be initiated on this component.
    var<public> RemainingDuration<public>:float = external {}

    # Event which fires when the shared cooldown expires.
    ExpiredEvent<native><public>:listenable(tuple()) = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Duration` | `float` | Length of the cooldown in seconds. Only used when above 0 |
| `RemainingDuration` | `float` | Seconds left on the current cooldown |
| `ExpiredEvent` | `listenable(tuple())` | Fires when the shared cooldown ends |
