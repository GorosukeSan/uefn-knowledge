# sight_emitter_component

> Summary: Marks an entity as something that can be seen.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/Perception`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# Marks an entity as something that can be seen.
sight_emitter_component<native><public> := class<final_super>(component):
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

## Notes
- Experimental (`@experimental`) feature.
