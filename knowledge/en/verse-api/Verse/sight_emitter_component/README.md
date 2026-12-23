# sight_emitter_component

> Summary: Marks an entity as something that can be seen.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Perception`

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
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `VisibilityPoints` | `var VisibilityPoints<public>:[]origin = external {}` | Points on the entity whose visibility determines the entity's visibility. The entity is perceived while any of these points are visible and its transform is ins |
| `PassiveEmissionEnabled` | `var PassiveEmissionEnabled<public>:logic = external {}` | Whether this emitter is currently perceivable by sight detectors. Set to false to suppress passive detection. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [OnBeginSimulation](OnBeginSimulation.md) |  |
| [OnEndSimulation](OnEndSimulation.md) |  |
| [GetRepresentedEntity](GetRepresentedEntity.md) | Returns the entity this emitter attributes perceptions to. Override for dynamic attribution, e.g. a held weapon attribut |
| [GetSightData](GetSightData.md) | Returns this emitter's current sight_data, evaluated from the given detector position. |

## Specification
- Editor record (other function pages on this page): `GetRepresentedEntity` is your own entity, the value of `GetSightData`, and when the emitter was `RemoveFromEntity`.

## Notes
- Experimental (`@experimental`) feature.
