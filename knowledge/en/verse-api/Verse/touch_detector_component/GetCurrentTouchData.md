# touch_detector_component.GetCurrentTouchData (@experimental)

> Summary: Return the latest touch_data cached for Emitter. Succeeds while this detector has an open contact with it, fails otherwise.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Perception/touch_detector_component`

## Declaration
```verse
# /Verse.org/Perception/touch_detector_component
# Return the latest touch_data cached for Emitter. Succeeds while this detector has an open contact with it, fails otherwise.
# Refreshed on every continuing-collide signal.
GetCurrentTouchData<public>(Emitter:touch_emitter_component)<transacts><decides>:touch_data = external {}
```

## Arguments and return values
- `Emitter`: The `touch_emitter_component` of the target to examine.
- Return value: [touch_data](../touch_data/README.md) (`Hit:collision_hit`).

## Failures and effects
- `<decides>`: fails if not currently in contact. `<transacts>`.

## Behavior in the editor
(v43.12)
- Failed both when a character with an emitter attached stood on the detector's floor and when it was placed in front of a wall (the collision event itself did not arrive).
- Partially verified (v43.12, in the editor): `Before moving a box into the detection box, and after it finishes moving (still overlapping)` → `before=fail during=fail events=[]`

## Notes
- `touch_detection_event.TouchData` is fixed to the value at the moment the state changed. Call this when you want values that keep changing during contact (such as the contact point) (the comment on `touch_detection_event` in the digest).
