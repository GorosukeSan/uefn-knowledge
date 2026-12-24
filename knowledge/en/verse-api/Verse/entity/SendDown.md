# entity.SendDown

> Summary: Hands a `scene_event` to the entity's own components and then to its descendants. The sender does not need to know who listens, which suits announcements such as "the round has started".
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

round_started_event<public> := class(scene_event):
    RoundNumber<public>:int = 1

# Goes on the parent of the whole game
round_announcer_component<public> := class<final_super>(component):
    @editable
    RoundSeconds:float = 60.0

    OnSimulate<override>()<suspends>:void =
        # Wait until the descendants' components are ready
        Sleep(0.0)
        var RoundNumber:int = 1
        loop:
            Entity.SendDown(round_started_event{RoundNumber := RoundNumber})
            Sleep(RoundSeconds)
            set RoundNumber += 1

# Can go on any descendant
round_listener_component<public> := class<final_super>(component):
    OnReceive<override>(SceneEvent:scene_event):logic =
        if (Started := round_started_event[SceneEvent]):
            Print("round {Started.RoundNumber}")
        # It is an announcement, so do not consume it
        false
```

The receiver checks the event type in `OnReceive` and returns `false`, meaning "I got it, pass it on".

The `Sleep(0.0)` at the start is there because an event sent before the descendants' components are ready would be missed.

## Behavior and notes
Components on the same entity receive it as well. If a receiver sits next to the sender, it hears its own event.

When a receiver returns `true`, the event reaches no further entity and the call returns `true`. For a request meant for a single recipient, this tells you whether anyone took it. For an announcement, one receiver returning `true` by mistake silences every entity that would have come after it, which can include neighboring branches and not only what is below it ([consumption rules](../../../uefn/02_SceneGraphDesign/SceneEventConsumption.md)).

Components outside the scene do not receive it. A `player` is not under the simulation root, so sending from the root does not reach it either.

`component` has a function with the same name, but that one delivers only to that single component. If you write `SendDown(…)` without `Entity.` inside a component, the descendants do not receive the event.

## Declaration
```verse
# Send a scene event to this entity and then down the hierarchy. First, SendDown/OnReceive will be invoked on each component on this entity. Next, SendDown will be invoked on each child entity.  Consuming the event at any point will halt propagation. Returns true if any participant consumed the event.
SendDown<native><native_callable><final><public>(SceneEvent:scene_event):logic
```

## Related
- [How far a scene_event travels](../../../uefn/02_SceneGraphDesign/SceneEventRouting.md)
