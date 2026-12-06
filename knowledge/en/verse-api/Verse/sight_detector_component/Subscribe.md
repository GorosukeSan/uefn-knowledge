# sight_detector_component.Subscribe

> Summary: Subscribes Receiver to sight events. When a `sight_detection_event` from this detector passes Filter, it is sent down to Receiver. Cancel the returned cancelable to unsubscribe.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Perception`

## Declaration
```verse
# Subscribes Receiver to sight events.
# When a `sight_detection_event` from this detector passes Filter, it is sent down to Receiver.
# Cancel the returned cancelable to unsubscribe.
Subscribe<public>(Receiver:entity, Filter:sight_filter)<transacts>:cancelable = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `A box 500 ahead (sight emitter) for 0.5 seconds → move it directly behind and wait 0.5 seconds` → `inCone=[S:Active] afterMoveBehind=[S:Active,S:Inactive]`
