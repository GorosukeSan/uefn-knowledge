# basic_interactable_component

> Summary: An [interactable_component](../interactable_component/README.md) with settings for holding, cooldowns and a limited number of uses. You add only the ones you need.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
Use it for things that take time to press or should not be used repeatedly, such as chests, charging or purchases. None of the four settings has any effect unless you add it.

| Setting | Effect |
| --- | --- |
| `InteractableDuration` | Succeeds after being held for a set time. Can also limit how many people hold at once |
| `Cooldown` | After anyone succeeds, no one can use it for a while |
| `CooldownPerAgent` | Only the person who succeeded has to wait |
| `SuccessLimit` | Stops working after a set number of successes |

## How to use it
This code creates a chest that opens after a two-second hold, then makes that person wait ten seconds and everyone else one second. If you add it in the editor and set it in the Details panel instead, the receiving side stays the same.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

OpenMessage<localizes>:message = "Open"
NotReadyMessage<localizes>:message = "Not ready"

# Goes on an entity that has a mesh
chest_component<public> := class<final_super>(component):
    OnSimulate<override>()<suspends>:void =
        Chest := GetOrAddInteractable()
        loop:
            Agent := Chest.SucceededEvent.Await()
            Wait := Chest.GetRemainingCooldownDurationAffectingAgent(Agent)
            Print("chest opened. next in {Wait} seconds")

    # When the entity re-enters the scene, reuses the one added before
    GetOrAddInteractable():basic_interactable_component =
        if (Existing := Entity.GetComponent[basic_interactable_component]):
            Existing
        else:
            Added := MakeInteractable()
            Entity.AddComponents(array{Added})
            Added

    MakeInteractable():basic_interactable_component =
        basic_interactable_component:
            Entity := Entity
            CanInteractMessage := OpenMessage
            CannotInteractMessage := NotReadyMessage
            # Two-second hold, one person at a time
            InteractableDuration := option:
                interactable_duration{InteractDuration := 2.0, MaxSimultaneousInteractors := option{1}}
            Cooldown := option{interactable_cooldown{Duration := 1.0}}
            CooldownPerAgent := option{interactable_cooldown_per_agent{Duration := 10.0}}
```

Hand out the reward on `SucceededEvent`. `StartedEvent` arrives when someone begins to press, so it would also reward people who let go midway.

You can change the values inside a setting later. Read `Chest.InteractableDuration?.InteractDuration` and overwrite it, for example to shorten the hold with an upgrade. The settings themselves can only be added or left out when you construct the component.

## Behavior and notes
When `Cooldown` starts, holds by other people in progress are cancelled. For something several people can hold at once, `CooldownPerAgent` is less surprising.

`GetRemainingCooldownDurationAffectingAgent` returns the remaining seconds: the longer of the shared and the personal cooldown, or 0 if there is none.

`Succeed[]` and `Cancel[]` complete or cancel the hold of someone who is pressing right now, and fail for anyone else. [Start](../interactable_component/Start.md) from code never creates a hold in progress, so they cannot be combined with it: in v44.00 they failed even right after `Start[]`.

The prompt switches between `CanInteractMessage` and `CannotInteractMessage` depending on whether the person can use it. If you set nothing, they are "Interact" and "Cannot Interact" (v44.00). A text such as "Not ready" makes the cooldown visible.

## Declaration
```verse
# An interactable component with a composable feature set.
basic_interactable_component<native><public> := class(interactable_component):
    # Attempt to cancel an interaction. Fails if the supplied agent is not currently interacting with the component.
    Cancel<native><public>(Agent:agent)<transacts><decides>:void

    # Attempt to succeed at an interaction. Success will also happen automatically after InteractDuration has elapsed after starting an interaction. Fails if the supplied agent is not currently interacting with the component.
    Succeed<native><public>(Agent:agent)<transacts><decides>:void

    # Get the remaining cooldown of the interactable for the supplied agent. This returns the duration left in seconds of either the shared or per agent cooldown, whichever is greater. Returns the same value when called multiple times within a transaction.
    GetRemainingCooldownDurationAffectingAgent<native><public>(Agent:agent):float

    # The agents which are currently interacting with this interactable.
    var<private> InteractingAgents<native><public>:[]agent = external {}

    @available {MinUploadedAtFNVersion := 4020}
    InteractMessage<override>(Agent:agent)<decides><reads>:message = external {}

    @available {MinUploadedAtFNVersion := 4020}
    @editable
    # Message shown if CanInteract succeeds.
    var CanInteractMessage<public>:message = external {}

    @available {MinUploadedAtFNVersion := 4020}
    @editable
    # Message shown if CanInteract fails.
    var CannotInteractMessage<public>:message = external {}

    @editable
    # Cooldowns begin elapsing on successful interactions. A cooldown which applies for all attempts to interact on this component.
    Cooldown<native><public>:?interactable_cooldown = external {}

    @editable
    # Cooldowns begin elapsing on successful interactions. A cooldown which applies for future attempts to interact on this component by the agent which succeeded.
    CooldownPerAgent<native><public>:?interactable_cooldown_per_agent = external {}

    @editable
    # Success limits prevent new interactions once the component has been successfully interacted with a specified number of times.
    SuccessLimit<native><public>:?interactable_success_limit = external {}

    @editable
    # An interaction with a duration does not succeed until the duration has elapsed, and success is not guaranteed as it can be canceled while the duration is active.
    InteractableDuration<native><public>:?interactable_duration = external {}
```

## Fields
| Field | Description |
| --- | --- |
| `InteractingAgents` | The people pressing right now. Read-only |
| `CanInteractMessage` `@editable` | Prompt shown when it can be used |
| `CannotInteractMessage` `@editable` | Prompt shown when it cannot be used |
| `Cooldown` `@editable` | Cooldown for everyone |
| `CooldownPerAgent` `@editable` | Cooldown only for the person who succeeded |
| `SuccessLimit` `@editable` | Maximum number of successes. The count can be reset |
| `InteractableDuration` `@editable` | Hold time and how many people can hold at once |

## Functions
| Function | Description |
| --- | --- |
| `Succeed` | Completes the hold of a person who is pressing. Fails otherwise |
| `Cancel` | Cancels the hold of a person who is pressing. Fails otherwise |
| `GetRemainingCooldownDurationAffectingAgent` | Returns the seconds until that person can use it again |
| `InteractMessage` | Returns the prompt for that person |

## Related
- [A door only the key holder can open](../../../uefn/06_Samples/KeyAndDoor.md)
