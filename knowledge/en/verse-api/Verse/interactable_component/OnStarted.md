# interactable_component.OnStarted

> Summary: Called from Start if CanInteract pass successfully to start the interaction. Overriding this function will allow you to create a custom interaction behaviour.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Called from Start if CanInteract pass successfully to start the interaction. Overriding this function will allow you to create a custom interaction behaviour.
OnStarted<native><native_callable><protected>(Agent:agent)<transacts><decides>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Called from native code (many of these are meant to be overridden, for example event receivers)
- `<protected>`: can be called only from inside a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Override OnStarted to send only StartedEvent → result of Start, number of calls, and events` → `start=ok calls=1 started=1 succeeded=0 canceled=0`
- Partially verified (v44.00, in the editor): `The overridden OnStarted fails → result of Start, number of calls (does it roll back) and events` → `start=fail calls=0 started=0 succeeded=0 canceled=0`

## Specification
- When it fails, `Start` fails too, and changes made inside `OnStarted` are rolled back (UEFN editor record: `start=fail calls=0 started=0`).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

my_interactable := class<final_super>(interactable_component):
    OnStarted<override>(Agent:agent)<transacts><decides>:void =
        SignalStartEvent(Agent)
        SignalSucceedEvent(Agent)
```
