# sight_emitter_component

> Summary: Component that makes an entity visible to sight detectors. It also decides which points count as being seen.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Perception`

## When to use it
Add it to an entity you want a [sight_detector_component](../sight_detector_component/README.md) to find. While hiding, set `PassiveEmissionEnabled` to false and the entity is not found even inside the view. That works for invisibility or for crouching in tall grass.

## How to use it
With no settings, visibility is decided by a single point at the entity's position. For large things, or targets that stick out from cover, put several points in `VisibilityPoints`. Seeing any one of them is enough. The entity's own position still has to be inside the cone.

To have the wielder found when a held weapon is seen, override [GetRepresentedEntity](GetRepresentedEntity.md).

## Behavior and notes
On v44.00, the value that could be read while in view was no longer available after `PassiveEmissionEnabled` was set to false.

[GetSightData](GetSightData.md) returns the value as seen from the position you pass. `Clarity` was 1.0 from both 500 cm and 5000 cm. To make distant targets harder to see, work out the distance yourself.

This component is experimental, so an island that uses it cannot be published.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# Marks an entity as something that can be seen.
sight_emitter_component<native><public> := class<final_super>(component):
    # Points on the entity whose visibility determines the entity's visibility.
    # The entity is perceived while any of these points are visible and its transform is inside the detector's cone.
    # An empty array defaults to a single point at the attached entity's transform.
    var VisibilityPoints<public>:[]origin = external {}

    # Whether this emitter is currently perceivable by sight detectors. Set to false to suppress passive detection.
    var PassiveEmissionEnabled<public>:logic = external {}

    OnBeginSimulation<override>():void = external {}

    OnEndSimulation<override>():void = external {}

    # Returns the entity this emitter attributes perceptions to.
    # Override for dynamic attribution, e.g. a held weapon attributing to its wielder.
    # Defaults to the entity this emitter is attached to.
    GetRepresentedEntity<public>()<transacts>:entity_handle = external {}

    # Returns this emitter's current sight_data, evaluated from the given detector position.
    GetSightData<public>(DetectorPosition:(/Verse.org/SpatialMath:)vector3)<transacts>:sight_data = external {}
```

- `@available {MinUploadedAtFNVersion := 4310}` (usable in projects uploaded with v43.10 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Fields
| Field | Declaration | Description |
| --- | --- | --- |
| `VisibilityPoints` | `var VisibilityPoints<public>:[]origin = external {}` | Points checked for visibility. If empty, a single point at the entity's position is used. |
| `PassiveEmissionEnabled` | `var PassiveEmissionEnabled<public>:logic = external {}` | Whether it can be found. It is not found while false. |

## Functions
| Function | Description |
| --- | --- |
| [OnBeginSimulation](OnBeginSimulation.md) | Called at the start. |
| [OnEndSimulation](OnEndSimulation.md) | Called at the end. |
| [GetRepresentedEntity](GetRepresentedEntity.md) | Returns the entity a sighting is attributed to. Can be overridden. |
| [GetSightData](GetSightData.md) | Returns the current `sight_data` as seen from the given position. |

## Related
- [Perception API](../../../uefn/02_SceneGraphDesign/PerceptionApi.md)
