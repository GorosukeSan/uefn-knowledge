# interactable_component.SignalCancelEvent

> Summary: Fires the CanceledEvent event.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Fires the CanceledEvent event.
SignalCancelEvent<native><protected>(Agent:agent)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `<protected>`: can be called only from inside a derived class

## Behavior in the editor
- v44.00: `SignalStartEvent → SignalCancelEvent inside OnStarted` → `start=ok calls=1 started=1 succeeded=0 canceled=1`

## Specification
- Calling `SignalStartEvent` → `SignalCancelEvent` inside `OnStarted` fires StartedEvent once and CanceledEvent once (SucceededEvent 0 times) (UEFN editor record).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

my_interactable := class<final_super>(interactable_component):
    OnStarted<override>(Agent:agent)<transacts><decides>:void =
        SignalStartEvent(Agent)
        SignalCancelEvent(Agent)
```
