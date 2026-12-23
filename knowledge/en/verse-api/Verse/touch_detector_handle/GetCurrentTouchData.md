# touch_detector_handle.GetCurrentTouchData

> Summary: Return the latest touch_data cached for Emitter. Succeeds while the detector has an open contact with it, fails otherwise. Refreshed on every continuing-collide signal.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Perception`

## Declaration
```verse
# Return the latest touch_data cached for Emitter. Succeeds while the detector has an open contact with it, fails otherwise. Refreshed on every continuing-collide signal.
GetCurrentTouchData<public>(Emitter:component_handle(touch_emitter_component))<transacts><decides>:touch_data = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Before moving a box into the detection box, and after it finishes moving (still overlapping)` → `before=noevent during=noevent events=[]`

## Specification
- In the editor: there were 0 events both before moving a box into the detection box and after overlapping, and since no event came, `GetCurrentTouchData` was not called (`noevent`).

## Example
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

OnTouched(Event:touch_detection_event):void =
    # 接触が続いている間だけ成功する
    if (Data := Event.Detector.GetCurrentTouchData[Event.Emitter]):
        Print("touching")
    else:
        Print("接触は終わった")
```
