# sight_detector_handle

> Summary: Handle to a `sight_detector_component`. Use to read the current sight_data for an emitter during an active detection.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Perception`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# Handle to a `sight_detector_component`. Use to read the current sight_data for an emitter during an active detection.
sight_detector_handle<public> := class<computes><final><epic_internal>(component_handle(sight_detector_component)):
    # Returns the current sight_data for the given emitter as seen by this detector.
    # Fails if the detector is not currently detecting the given emitter.
    GetCurrentSightData<public>(Emitter:component_handle(sight_emitter_component))<transacts><decides>:sight_data = external {}
```

- `@available {MinUploadedAtFNVersion := 4310}` (usable in projects uploaded with v43.10 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Functions
| Function | Description (digest) |
| --- | --- |
| [GetCurrentSightData](GetCurrentSightData.md) | Returns the current sight_data for the given emitter as seen by this detector. Fails if the detector is not currently de |

## Behavior in the editor
(Unverified)

## Specification
- In the editor: for a box 500 ahead, `GetCurrentSightData` succeeded with `clarity=1.000000`, and it failed when `PassiveEmissionEnabled` of the emitter was set to false.
