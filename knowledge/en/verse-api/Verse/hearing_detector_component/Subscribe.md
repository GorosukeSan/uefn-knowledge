# hearing_detector_component.Subscribe

> Summary: Subscribes Receiver to hearing events. When a `hearing_detection_event` from this detector passes Filter, it is sent down to Receiver. Cancel the returned cancelable to unsubscribe.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Perception`

## Declaration
```verse
# Subscribes Receiver to hearing events.
# When a `hearing_detection_event` from this detector passes Filter, it is sent down to Receiver.
# Cancel the returned cancelable to unsubscribe.
Subscribe<public>(Receiver:entity, Filter:hearing_filter)<transacts>:cancelable = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Place a passive emitter inside the detection box for 0.3 seconds → Emit after Cancel` → `events=[] afterCancelAndEmit=[]`
