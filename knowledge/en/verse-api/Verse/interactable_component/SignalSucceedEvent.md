# interactable_component.SignalSucceedEvent

> Summary: Fires the SucceededEvent event.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Fires the SucceededEvent event.
SignalSucceedEvent<native><protected>(Agent:agent)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `<protected>`: can be called only from inside a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SignalStartEvent → SignalSucceedEvent inside OnStarted` → `start=ok calls=1 started=1 succeeded=1 canceled=0`

## Specification
- Calling it right after `SignalStartEvent` inside `OnStarted` fires StartedEvent once and SucceededEvent once (UEFN editor record).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

my_interactable := class<final_super>(interactable_component):
    OnStarted<override>(Agent:agent)<transacts><decides>:void =
        SignalStartEvent(Agent)
        SignalSucceedEvent(Agent)
```
