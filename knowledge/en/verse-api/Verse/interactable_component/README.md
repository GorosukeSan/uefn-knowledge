# interactable_component

> Summary: Used to handle general interaction.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Used to handle general interaction.
interactable_component<native><public> := class<final_super>(component, enableable):
    # Enable interaction with the component.
    Enable<native><override>():void

    # Disable interaction with the component. Disabled components do not provide interaction prompts.
    Disable<native><override>():void

    # Succeeds if the component is enabled, fails if it’s disabled.
    IsEnabled<native><override>()<transacts><decides>:void

    # Event fires when a successful interaction starts. Sends the interacting agent. InteractDuration at or below 0 makes this event identical to InteractSucceededEvent.
    StartedEvent<native><public>:listenable(agent) = external {}

    # Event fires when an interaction has completed successfully. Sends the formerly interacting agent. InteractDuration at or below 0 makes this event identical to InteractStartedEvent.
    SucceededEvent<native><public>:listenable(agent) = external {}

    # Event fires when an interaction has ended before completing successfully. Sends the formerly interacting agent. interactable_component cannot be canceled, this event is provided for subclasses to fire where appropriate.
    CanceledEvent<native><public>:listenable(agent) = external {}

    # Attempt to start an interaction. Fails if the agent does not pass the CanInteract function.
    Start<final><public>(Agent:agent)<transacts><decides>:void = external {}

    # Fires the StartedEvent event.
    SignalStartEvent<native><protected>(Agent:agent)<transacts>:void

    # Fires the SucceededEvent event.
    SignalSucceedEvent<native><protected>(Agent:agent)<transacts>:void

    # Fires the CanceledEvent event.
    SignalCancelEvent<native><protected>(Agent:agent)<transacts>:void

    # Called from Start if CanInteract pass successfully to start the interaction. Overriding this function will allow you to create a custom interaction behaviour.
    OnStarted<native><native_callable><protected>(Agent:agent)<transacts><decides>:void

    # Returns whether the specified agent can interact.
    CanInteract<native><native_callable><public>(Agent:agent)<decides><reads>:void

    # Returns an appropriate message to display to players to communicate the current state of the interactable.
    InteractMessage<native><native_callable><public>(Agent:agent)<decides><reads>:message
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `StartedEvent` | `StartedEvent<native><public>:listenable(agent) = external {}` | Event fires when a successful interaction starts. Sends the interacting agent. InteractDuration at or below 0 makes this event identical to InteractSucceededEve |
| `SucceededEvent` | `SucceededEvent<native><public>:listenable(agent) = external {}` | Event fires when an interaction has completed successfully. Sends the formerly interacting agent. InteractDuration at or below 0 makes this event identical to I |
| `CanceledEvent` | `CanceledEvent<native><public>:listenable(agent) = external {}` | Event fires when an interaction has ended before completing successfully. Sends the formerly interacting agent. interactable_component cannot be canceled, this |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enable interaction with the component. |
| [Disable](Disable.md) | Disable interaction with the component. Disabled components do not provide interaction prompts. |
| [IsEnabled](IsEnabled.md) | Succeeds if the component is enabled, fails if it’s disabled. |
| [Start](Start.md) | Attempt to start an interaction. Fails if the agent does not pass the CanInteract function. |
| [SignalStartEvent](SignalStartEvent.md) | Fires the StartedEvent event. |
| [SignalSucceedEvent](SignalSucceedEvent.md) | Fires the SucceededEvent event. |
| [SignalCancelEvent](SignalCancelEvent.md) | Fires the CanceledEvent event. |
| [OnStarted](OnStarted.md) | Called from Start if CanInteract pass successfully to start the interaction. Overriding this function will allow you to |
| [CanInteract](CanInteract.md) | Returns whether the specified agent can interact. |
| [InteractMessage](InteractMessage.md) | Returns an appropriate message to display to players to communicate the current state of the interactable. |

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# interactable_component を「有効かどうか」で絞る
Enabled(Cs:[]interactable_component)<transacts>:[]interactable_component =
    for (C : Cs, C.IsEnabled[]):
        C

# 成功したら誰がインタラクトしたかを返す
WaitSucceeded(C:interactable_component)<suspends>:agent =
    C.SucceededEvent.Await()
```
