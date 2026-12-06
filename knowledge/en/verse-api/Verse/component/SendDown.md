# component.SendDown

> Summary: Send a scene event to this component, invoking OnReceive.  Returns true if any participant consumed the event.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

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
