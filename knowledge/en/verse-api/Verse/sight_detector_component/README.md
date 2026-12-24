# sight_detector_component

> Summary: Component that lets an entity see. It reports targets that enter its cone of view as events that pass your filter.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Perception`

## When to use it
Use it for guards or security cameras that should react only when a target is in view with nothing in between. Add a [sight_emitter_component](../sight_emitter_component/README.md) to whatever should be seen.

If being near is enough regardless of direction, [hearing_detector_component](../hearing_detector_component/README.md) fits better. Sight needs no mesh on either side.

## How to use it
Set the width of the view with `HalfAngle` (radians) and its reach with `Range` (cm). **Neither has a default, so always pass both when you create it in Verse.** Then register a receiver and a filter with [Subscribe](Subscribe.md). See the sample in [Perception API](../../../uefn/02_SceneGraphDesign/PerceptionApi.md) for the whole code.

If "spotted" and "lost" flicker at the edge of the view, add some slack to `HysteresisAngle` and `HysteresisRange`. Only the check for losing the target gets wider.

## Behavior and notes
On v44.00, `Active` arrived for a box 500 cm ahead, and `Inactive` arrived when the box was moved directly behind.

For the current value while a target is in view, ask the event's `Detector` with [GetCurrentSightData](../sight_detector_handle/GetCurrentSightData.md). Up to v43.12 that function was on this component.

This component is experimental, so an island that uses it cannot be published.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# Marks an entity as something that can see.
# HalfAngle, Range, and NearClipRadius together define the sight cone, aligned along the entity's Forward axis.
sight_detector_component<native><public> := class<final_super>(component):
    @editable
    # Cone half-angle in radians. Clamped between `0.0` and `pi`.
    var HalfAngle<native><public>:float

    @editable
    # Cone length in centimeters.
    var Range<native><public>:float

    @editable
    # Additional radians beyond HalfAngle before an Active detection transitions to Inactive.
    var HysteresisAngle<native><public>:float = external {}

    @editable
    # Additional centimeters beyond Range before an Active detection transitions to Inactive.
    var HysteresisRange<native><public>:float = external {}

    @editable
    # Radius in centimeters around the sensor within which emitters are not perceived.
    var NearClipRadius<native><public>:float = external {}

    OnBeginSimulation<override>():void = external {}

    OnSimulate<override>()<suspends>:void = external {}

    OnEndSimulation<override>():void = external {}

    # Subscribes Receiver to sight events.
    # When a `sight_detection_event` from this detector passes Filter, it is sent down to Receiver.
    # Cancel the returned cancelable to unsubscribe.
    Subscribe<public>(Receiver:entity, Filter:sight_filter)<transacts>:cancelable = external {}
```

- `@available {MinUploadedAtFNVersion := 4310}` (usable in projects uploaded with v43.10 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Fields
| Field | Declaration | Description |
| --- | --- | --- |
| `HalfAngle` `@editable` | `var HalfAngle<native><public>:float` | Half of the view angle, in radians. Clamped between 0 and `pi`. |
| `Range` `@editable` | `var Range<native><public>:float` | Length of the view, in centimeters. |
| `HysteresisAngle` `@editable` | `var HysteresisAngle<native><public>:float = external {}` | Extra angle before the target counts as lost, in radians. |
| `HysteresisRange` `@editable` | `var HysteresisRange<native><public>:float = external {}` | Extra distance before the target counts as lost, in centimeters. |
| `NearClipRadius` `@editable` | `var NearClipRadius<native><public>:float = external {}` | Emitters closer than this distance (cm) are not seen. |

## Functions
| Function | Description |
| --- | --- |
| [OnBeginSimulation](OnBeginSimulation.md) | Called at the start. |
| [OnSimulate](OnSimulate.md) | Runs while simulating. |
| [OnEndSimulation](OnEndSimulation.md) | Called at the end. |
| [Subscribe](Subscribe.md) | Registers a receiver and a filter. `Cancel()` the returned value to stop. |

## Related
- [Perception API](../../../uefn/02_SceneGraphDesign/PerceptionApi.md)
