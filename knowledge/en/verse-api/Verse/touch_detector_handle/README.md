# touch_detector_handle

> Summary: Handle to a `touch_detector_component`.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Perception`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
@experimental
# Handle to a `touch_detector_component`.
touch_detector_handle<public> := class<computes><final><epic_internal>(component_handle(touch_detector_component)):
    # Return the latest touch_data cached for Emitter. Succeeds while the detector has an open contact with it, fails otherwise. Refreshed on every continuing-collide signal.
    GetCurrentTouchData<public>(Emitter:component_handle(touch_emitter_component))<transacts><decides>:touch_data = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Functions
| Function | Description (digest) |
| --- | --- |
| [GetCurrentTouchData](GetCurrentTouchData.md) | Return the latest touch_data cached for Emitter. Succeeds while the detector has an open contact with it, fails otherwis |

## Behavior in the editor
(Unverified)
