# component.SendDown

> Summary: Send a scene event to this component, invoking OnReceive.  Returns true if any participant consumed the event.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Send a scene event to this component, invoking OnReceive.  Returns true if any participant consumed the event.
SendDown<native><native_callable><final><public>(SceneEvent:scene_event):logic
```

## Properties (from the declaration)
- Called from native code (many of these are meant to be overridden, for example event receivers)
- `<final>`: cannot be overridden in a derived class
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SendDown from another component (probe_component2)` → `ret=false sameEntity=0 child=0`
- Partially verified (v44.00, in the editor): `Compare component.SendDown with entity.SendDown (receive counts of itself and children, return value when consumed)` → `component ret=0 recv=10 | entity ret=0 recv=21 | consume ret=1 recv=31`

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

ping := class(scene_event){}
c := class<final_super>(component):
    NotifySiblings():void =
        for (C : Entity.GetComponents()):
            C.SendDown(ping{})
```
