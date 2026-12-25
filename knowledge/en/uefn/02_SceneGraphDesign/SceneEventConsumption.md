# Consuming a scene_event (the return value of OnReceive)

> Summary: If `OnReceive` returns `true`, the event does not move on to the next entity (descendants for SendDown, ancestors for SendUp). The remaining components on the same entity still receive it. Unify one rule across the project: events that have receivers on several entities are not consumed.
> Applies to: UEFN v43.00

## Problem / Background
- When `OnReceive(SceneEvent):logic` returns `true`, propagation stops at that entity and the event does not reach descendants (SendDown) or ancestors (SendUp).
- **Even if you return `true`, the remaining components on the same entity still receive the event. It stops from the next entity (a child entity) onward.** With A and B on one entity (both returning `true`) and one receiver on a child entity, a `SendDown` reached both A and B, in the order A then B, and did not reach the component on the child entity. `SendDown` returned true (v43.00). This also matches the comment on `OnReceive` in the v43 digest ("stops propagation to the next entity").
- **The order in which components on the same entity are called is not defined.** If one component consumes, whether the other receivers get the event depends on the order.
- When a component in the middle consumes an event, the following can happen:
  - A component in the middle consumes a forced-move notification, so the HUD and camera on child entities are not cleaned up.
  - When a "close" event is sent with SendDown to two Widgets under the same parent, the one that receives it first consumes it and the other does not close (this happens when the two are on separate child entities).
  - A join notification is consumed halfway and never reaches the receivers below.

## Solution

### 1. The default is false (pass through)
Every ordinary reacting component returns `false`, so that every reaction in the lineup receives the event.

```verse
OnReceive<override>(SceneEvent:scene_event):logic =
    if (Started := game_started_event[SceneEvent]):
        HandleStarted(Started)
    false   # do not consume events broadcast to everyone
```

### 2. Only "individual operations with a single destination" may be consumed
- Events delivered to everyone (join / leave / respawn / forced move / result / start / end) must **not be consumed**. Write "do not consume" in a comment on the event type definition.
- In a nested structure where you **do not want an upper level to pick it up** (for example, you do not want a parent component that watches the whole area to pick up the enter/leave of a child Volume), the child returns `true` explicitly. Leave this in a comment as an intended exception.

### 2b. Check the type before consuming
If you return `true` without looking at the kind, you also swallow events of kinds you do not know. Return `true` only when you could cast to the event type you are the destination of.

### 2c. Let the sender detect "nobody handled it"
`SendDown` returns `logic`, and it is true when someone consumes the event. For an individual operation with a single destination, assume the receiver consumes it, and if the result is false you can fall back to default handling. `SendUp` also returns true when someone consumes the event (v44.00).
```verse
Handled := Entity.SendDown(request_event{})
if (Handled?):
    OnHandledByDescendant()
else:
    HandleWithDefault()   # no descendant handled it
```

#### Example: pass notifications through, consume only individual requests

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Notification for everyone. Never consumed
round_started_event := class(scene_event):
    RoundNumber:int = 1

# An individual operation with one destination. The receiving component consumes it
open_door_request_event := class(scene_event):
    Requester:string = ""

door_receiver_component := class<final_super>(component):
    OnReceive<override>(SceneEvent:scene_event):logic =
        if (Started := round_started_event[SceneEvent]):
            Print("door: round {Started.RoundNumber}")
            return false
        if (Request := open_door_request_event[SceneEvent]):
            Print("door: opened for {Request.Requester}")
            return true
        false

door_sender_component := class<final_super>(component):
    OnSimulate<override>()<suspends>:void =
        Sleep(1.0)
        Entity.SendDown(round_started_event{RoundNumber := 1})
        Handled := Entity.SendDown(open_door_request_event{Requester := "sender"})
        if (Handled?):
            Print("sender: handled")
        else:
            Print("sender: nobody handled it")
```

Attach the two components to the same entity and you can follow the flow as is. The round start passes with `false`, and only the door request returns `true` after its type is checked. The sender looks at the return value of `SendDown` to handle the case where there was no receiver.

### 3. Split order-dependent work into dedicated events
If you need an order such as "show the HUD after the main component is ready", do not make receivers compete for the same event. After processing, the main component sends a **separate dedicated event** (for setup / cleanup) with SendDown.

### 4. Do not wait inside OnReceive
`OnReceive` is not suspends. Only check conditions and call `event.Signal()`, and do the waiting on the `OnSimulate` side ([Component lifecycle](ComponentLifecycle.md)).

## Anti-patterns
- Returning `true` for an event broadcast to everyone because "I handled it".
- Returning `true` without checking the event type (swallowing events of kinds you do not know).
- Putting several receivers on one entity and relying on the evaluation order of components.
- Letting events pass straight through while a child Volume is closed (disabled), so the parent's range check reacts wrongly.

## Related
- [Routing scene_event](SceneEventRouting.md)
- [Component lifecycle](ComponentLifecycle.md)
- [Event ordering and the "if accepted, it must complete" contract](EventOrderingAndCompletionContract.md)
