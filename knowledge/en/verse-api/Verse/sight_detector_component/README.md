# sight_detector_component

> Summary: Marks an entity as something that can see. HalfAngle, Range, and NearClipRadius together define the sight cone, aligned along the entity's Forward axis.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Perception`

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
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `HalfAngle` `@editable` | `var HalfAngle<native><public>:float` | Cone half-angle in radians. Clamped between `0.0` and `pi`. |
| `Range` `@editable` | `var Range<native><public>:float` | Cone length in centimeters. |
| `HysteresisAngle` `@editable` | `var HysteresisAngle<native><public>:float = external {}` | Additional radians beyond HalfAngle before an Active detection transitions to Inactive. |
| `HysteresisRange` `@editable` | `var HysteresisRange<native><public>:float = external {}` | Additional centimeters beyond Range before an Active detection transitions to Inactive. |
| `NearClipRadius` `@editable` | `var NearClipRadius<native><public>:float = external {}` | Radius in centimeters around the sensor within which emitters are not perceived. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [OnBeginSimulation](OnBeginSimulation.md) |  |
| [OnSimulate](OnSimulate.md) |  |
| [OnEndSimulation](OnEndSimulation.md) |  |
| [Subscribe](Subscribe.md) | Subscribes Receiver to sight events. When a `sight_detection_event` from this detector passes Filter, it is sent down to |

## Specification
- In the editor: a box 500 ahead (sight emitter) gives `[S:Active]`, and moving it directly behind gives `[S:Active,S:Inactive]`. `Active` / `Inactive` fire as it goes in and out of view.

## Notes
- Experimental (`@experimental`) feature.
