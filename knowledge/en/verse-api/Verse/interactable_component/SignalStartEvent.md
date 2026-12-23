# interactable_component.SignalStartEvent

> Summary: Fires the StartedEvent event.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Fires the StartedEvent event.
SignalStartEvent<native><protected>(Agent:agent)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `<protected>`: can be called only from inside a derived class

## Behavior in the editor
- v44.00: `Call only SignalStartEvent inside OnStarted → number of events` → `start=ok calls=1 started=1 succeeded=0 canceled=0`

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

my_interactable := class<final_super>(interactable_component):
    OnStarted<override>(Agent:agent)<transacts><decides>:void =
        SignalStartEvent(Agent)
```
