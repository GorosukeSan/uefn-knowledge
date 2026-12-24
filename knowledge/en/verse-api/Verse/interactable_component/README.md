# interactable_component

> Summary: Shows an interaction prompt to people nearby and accepts the interaction. You receive the person who pressed it as an `agent`, which is enough for a door switch or something to examine.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
Use it for things that react as soon as they are pressed. For holding, cooldowns or a limited number of uses, choose [basic_interactable_component](../basic_interactable_component/README.md), which adds them. For something that reacts to touch alone, use `EntityEnteredEvent` on [mesh_component](../mesh_component/README.md).

You cannot put both on the same entity: they belong to the same `interactable_component` group, and only one of a group fits on an entity.

## How to use it
Add this component to an entity with a mesh and wait for `SucceededEvent`. The sample goes on the same entity and switches a light.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Goes on an entity with a mesh, a light and an interactable_component
light_switch_component<public> := class<final_super>(component):
    # Seconds before it accepts the next press
    @editable
    RestSeconds:float = 1.0

    OnSimulate<override>()<suspends>:void =
        if:
            Interactable := Entity.GetComponent[interactable_component]
            Light := Entity.GetComponent[light_component]
        then:
            loop:
                Interactable.SucceededEvent.Await()
                Toggle(Light)
                Rest(Interactable)
        else:
            Print("light_switch: interactable or light is missing")

    # Hides the prompt while resting. Always turns back on, even if it ends midway
    Rest(Interactable:interactable_component)<suspends>:void =
        Interactable.Disable()
        defer:
            Interactable.Enable()
        Sleep(RestSeconds)

    Toggle(Light:light_component):void =
        if (Light.IsEnabled[]):
            Light.Disable()
        else:
            Light.Enable()
```

Write the reaction for `SucceededEvent`. `StartedEvent` only reports the beginning; with a derived type that requires holding, it would trigger as soon as someone starts to press.

To decide per person whether it can be used, derive from it and add a condition in [CanInteract](CanInteract.md). To change the prompt, override `InteractMessage`. By default it returns "Interact" when usable and "Can't Interact" while disabled (v44.00).

## Behavior and notes
It accepts interaction as soon as it is added. After `Disable()` no prompt is shown, and `CanInteract[]` and `Start[]` fail. This applies to everyone; to block a single person, refuse in `CanInteract`.

`CanceledEvent` is not sent by this type itself. According to the digest, it exists for derived classes to send when appropriate.

`SignalStartEvent`, `SignalSucceedEvent` and `SignalCancelEvent` are for building your own kind of interaction in a derived class ([OnStarted](OnStarted.md)). Only the events you signal are sent.

Up to v43.12, one that was disabled before the game started did not come back with `Enable()`. A fix was announced for v44.00 ([fixed issues](../../../uefn/02_SceneGraphDesign/InteractableComponentFixes.md)).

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
| Field | Description |
| --- | --- |
| `StartedEvent` | Sends the person when the interaction starts |
| `SucceededEvent` | Sends the person when the interaction succeeds |
| `CanceledEvent` | Sends the person when it ends early. Sent by derived classes |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Accepts interaction from everyone |
| `Disable` | Stops interaction for everyone and hides the prompt |
| `IsEnabled` | Succeeds unless it is disabled |
| [CanInteract](CanInteract.md) | Succeeds if the person may use it. Override to add conditions |
| `InteractMessage` | Returns the prompt text. Override to change it |
| [Start](Start.md) | Starts an interaction from code |
| [OnStarted](OnStarted.md) | What happens at the start. Override to replace it |
| `SignalStartEvent` | Sends `StartedEvent` from a derived class |
| `SignalSucceedEvent` | Sends `SucceededEvent` from a derived class |
| `SignalCancelEvent` | Sends `CanceledEvent` from a derived class |

## Related
- [A door only the key holder can open](../../../uefn/06_Samples/KeyAndDoor.md)
