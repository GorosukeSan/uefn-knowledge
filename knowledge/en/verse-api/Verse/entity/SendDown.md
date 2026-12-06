# entity.SendDown

> Summary: Send a scene event to this entity and then down the hierarchy. First, SendDown/OnReceive will be invoked on each component on this entity. Next, SendDown will be invoked on each child entity.  Consuming the event at any point will halt propagation. Returns true if any participant consumed the event.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Send a scene event to this entity and then down the hierarchy. First, SendDown/OnReceive will be invoked on each component on this entity. Next, SendDown will be invoked on each child entity.  Consuming the event at any point will halt propagation. Returns true if any participant consumed the event.
SendDown<native><native_callable><final><public>(SceneEvent:scene_event):logic
```

## Properties (from the declaration)
- Called from native code (many of these are meant to be overridden, for example event receivers)
- `<final>`: cannot be overridden in a derived class
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SendDown a non-consumed event from the parent with receivers on parent and child` → `ret=false parent=1 child=1`
- Partially verified (v44.00, in the editor): `SendDown from the parent for an event the parent consumes` → `ret=true parent=1 child=0`
- Partially verified (v44.00, in the editor): `With parent > two children > grandchild (all with components), SendDown a non-consumed event from the parent and look at each receive count` → `ret=false parent=1 k1=1 k2=1 grand=1` — second direction: with receivers on the parent and child and an event that does not consume, ret=false parent=1 child=1
