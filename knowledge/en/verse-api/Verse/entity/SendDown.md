# entity.SendDown

> Summary: Send a scene event to this entity and then down the hierarchy. First, SendDown/OnReceive will be invoked on each component on this entity. Next, SendDown will be invoked on each child entity.  Consuming the event at any point will halt propagation. Returns true if any participant consumed the event.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SceneGraph`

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
- Verified (v44.00, in the editor; 2 ways: the return value and the receive counts of parent, child and grandchild (consuming / not))

## Specification
- When consumed (`OnReceive` is true), the rest of the frontier is not visited (loop condition `!bConsumed`). It is still delivered to the remaining components on the same entity (UEFN editor record: when the parent consumes, it does not reach the child).

## Example
```verse
using { /Verse.org/SceneGraph }

ping_event := class(scene_event){}

# 子孫へ通知する。component は OnReceive で受ける
Broadcast(E:entity):logic =
    E.SendDown(ping_event{})

listener_component := class<final_super>(component):
    OnReceive<override>(SceneEvent:scene_event):logic =
        if (ping_event[SceneEvent]):
            false   # 消費しない
        else:
            false
```
