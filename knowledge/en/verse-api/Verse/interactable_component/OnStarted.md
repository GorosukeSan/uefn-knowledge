# interactable_component.OnStarted

> Summary: Called when the interaction starts, after `CanInteract` has passed. Override it to define yourself what happens between the start and the success.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

If you only need holding or a cooldown, the settings of [basic_interactable_component](../basic_interactable_component/README.md) are enough. Override this when you want to change what counts as success, such as "two people have to touch it".

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Succeeds only after two different people have used it
two_person_interactable_component<public> := class<final_super>(interactable_component):
    var FirstAgent<private>:?agent = false

    OnStarted<override>(Agent:agent)<transacts><decides>:void =
        SignalStartEvent(Agent)
        if (Waiting := FirstAgent?):
            # The same person again fails here, as if it never started
            Waiting <> Agent
            set FirstAgent = false
            SignalSucceedEvent(Agent)
        else:
            set FirstAgent = option{Agent}
```

The events that arrive are the ones you signal here. If you call only `SignalStartEvent`, only `StartedEvent` is sent and the interaction does not count as successful.

## Behavior and notes
It is `<decides>`, so if a line fails, `Start[]` fails too. When an `OnStarted` that fails was tried in v44.00, the variable it had changed was restored and no event arrived. You can mix checks and changes without leaving a half-finished state.

The moment of the call changed in v43.00. For `basic_interactable_component`, `OnStarted` and `StartedEvent` came at the end of the hold up to v42, and come at its beginning since v43. Handle work that belongs after completion, such as a purchase or a toggle, in `SucceededEvent`.

## Declaration
```verse
# Called from Start if CanInteract pass successfully to start the interaction. Overriding this function will allow you to create a custom interaction behaviour.
OnStarted<native><native_callable><protected>(Agent:agent)<transacts><decides>:void
```
