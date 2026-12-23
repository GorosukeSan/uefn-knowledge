# hearing_detector_handle

> Summary: Handle to a `hearing_detector_component`. Use to read the current `hearing_data` for an emitter during an active detection.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Perception`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# Handle to a `hearing_detector_component`. Use to read the current `hearing_data` for an emitter during an active detection.
hearing_detector_handle<public> := class<computes><final><epic_internal>(component_handle(hearing_detector_component)):
    # Returns the current hearing_data for the given emitter as heard by this detector.
    # Fails if the detector is not currently detecting the given emitter.
    GetCurrentHearingData<public>(Emitter:component_handle(hearing_emitter_component))<transacts><decides>:hearing_data = external {}
```

- `@available {MinUploadedAtFNVersion := 4310}` (usable in projects uploaded with v43.10 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Functions
| Function | Description (digest) |
| --- | --- |
| [GetCurrentHearingData](GetCurrentHearingData.md) | Returns the current hearing_data for the given emitter as heard by this detector. Fails if the detector is not currently |

## Behavior in the editor
(Unverified)

## Specification
- In the editor: after doing `RemoveFromEntity` on a detector while it is hearing, `currentAfterRemove=noevent` (there is no event, so `GetCurrentHearingData` could not be called).
