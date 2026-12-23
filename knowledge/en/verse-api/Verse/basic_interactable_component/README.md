# basic_interactable_component

> Summary: An interactable component with a composable feature set.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/SceneGraph`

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
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `InteractingAgents` | `var<private> InteractingAgents<native><public>:[]agent = external {}` | The agents which are currently interacting with this interactable. |
| `CanInteractMessage` `@editable` | `var CanInteractMessage<public>:message = external {}` | Message shown if CanInteract succeeds. |
| `CannotInteractMessage` `@editable` | `var CannotInteractMessage<public>:message = external {}` | Message shown if CanInteract fails. |
| `Cooldown` `@editable` | `Cooldown<native><public>:?interactable_cooldown = external {}` | Cooldowns begin elapsing on successful interactions. A cooldown which applies for all attempts to interact on this component. |
| `CooldownPerAgent` `@editable` | `CooldownPerAgent<native><public>:?interactable_cooldown_per_agent = external {}` | Cooldowns begin elapsing on successful interactions. A cooldown which applies for future attempts to interact on this component by the agent which succeeded. |
| `SuccessLimit` `@editable` | `SuccessLimit<native><public>:?interactable_success_limit = external {}` | Success limits prevent new interactions once the component has been successfully interacted with a specified number of times. |
| `InteractableDuration` `@editable` | `InteractableDuration<native><public>:?interactable_duration = external {}` | An interaction with a duration does not succeed until the duration has elapsed, and success is not guaranteed as it can be canceled while the duration is active |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Cancel](Cancel.md) | Attempt to cancel an interaction. Fails if the supplied agent is not currently interacting with the component. |
| [Succeed](Succeed.md) | Attempt to succeed at an interaction. Success will also happen automatically after InteractDuration has elapsed after st |
| [GetRemainingCooldownDurationAffectingAgent](GetRemainingCooldownDurationAffectingAgent.md) | Get the remaining cooldown of the interactable for the supplied agent. This returns the duration left in seconds of eith |
| [InteractMessage](InteractMessage.md) |  |

## Specification
- The 4 features are added with fields of `@editable` that have `?`: `Cooldown` (`?interactable_cooldown`), `CooldownPerAgent` (`?interactable_cooldown_per_agent`), `SuccessLimit` (`?interactable_success_limit`), `InteractableDuration` (`?interactable_duration`). All are unset by default (UEFN editor record: the default of pickup is `cooldown=none duration=none successLimit=none`).
- `InteractingAgents`: `var<private> []agent`. It can be read (`.Length`, `Find[A]`, `for`), but `set` gives V3509 (the message is `expects a value of type false`). It holds "the agent currently interacting", but `Start[]` from Verse advances to success without waiting for the hold, so it stays 0 in the editor (UEFN editor record).
- `CanInteract` fails during the global or personal cooldown (UEFN editor record). The cooldown starts "after success" (digest).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Msg<localizes>:message = "開ける"

# 5 秒の全体クールダウンと、1 人 2 秒のクールダウン付き
MakeDoor(E:entity):basic_interactable_component =
    basic_interactable_component{
        Entity := E,
        CanInteractMessage := Msg,
        Cooldown := option{interactable_cooldown{Duration := 5.0}},
        CooldownPerAgent := option{interactable_cooldown_per_agent{Duration := 2.0}}}
```
