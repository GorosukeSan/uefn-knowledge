# entity.SendUp

> Summary: Send a scene event to this entity and then up the hierarchy. First, SendDown/OnReceive will be invoked on each component on this entity. Next, SendUp will be invoked on this entity's parent. Consuming the event at any point will halt propagation. Returns true if any participant consumed the event.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Send a scene event to this entity and then up the hierarchy. First, SendDown/OnReceive will be invoked on each component on this entity. Next, SendUp will be invoked on this entity's parent. Consuming the event at any point will halt propagation. Returns true if any participant consumed the event.
SendUp<native><native_callable><final><public>(SceneEvent:scene_event):logic
```

## Properties (from the declaration)
- Called from native code (many of these are meant to be overridden, for example event receivers)
- `<final>`: cannot be overridden in a derived class
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `Receivers on parent and child, SendUp from the child for an event that is not consumed` → `ret=false parent=1 child=1`
- v44.00: `Receivers only on the parent and grandchild (none on the child between). SendUp a non-consumed / a consumed event in turn from the grandchild and look at the receive counts` → `nonConsume ret=false parent=1 grand=1 | consume ret=true parent=1 grand=2` — second direction: with receivers on the parent and child and an event that does not consume, ret=false parent=1 child=1

## Example
```verse
using { /Verse.org/SceneGraph }

ping_event := class(scene_event){}

# 親方向へ通知する。どこかが消費したら true
Notify(E:entity):logic =
    E.SendUp(ping_event{})
```
