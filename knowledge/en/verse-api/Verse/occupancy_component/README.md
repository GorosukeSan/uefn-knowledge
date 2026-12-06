# occupancy_component

> Summary: A component that lets its entity be occupied by one other entity, and possessed by that occupant's agent.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# A component that lets its entity be occupied by one other entity, and possessed by that occupant's agent.
occupancy_component<native><public> := class<final_super>(possessable_component, enableable):
```

- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Occupant` | `var<private> Occupant<native><final><public>:?entity = external {}` | The entity currently occupying this component. |
| `OccupiedEvent` | `OccupiedEvent<native><final><public>:listenable(tuple(occupancy_component, entity)) = external {}` | Fires when an occupant takes this. Payload is (this component, the occupant entity). |
| `VacatedEvent` | `VacatedEvent<native><final><public>:listenable(tuple(occupancy_component, entity)) = external {}` | Fires when an occupant leaves. Payload is (this component, the former occupant entity). |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enable this, allowing it to be occupied. |
| [Disable](Disable.md) | Disable this. A disabled occupancy_component cannot be occupied; an existing occupant is left alone. |
| [IsEnabled](IsEnabled.md) | Succeeds if this is enabled, fails if it's disabled. |
| [Vacate](Vacate.md) | Clear the occupant. No-op when unoccupied. |
| [Occupy](Occupy.md) | Occupies this with NewOccupant. Fails if this this component is disabled, already occupied. |
| [CanOccupy](CanOccupy.md) | Reports whether this component can be occupied, i.e. not disabled or already occupied. |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Subscribe to OccupiedEvent / VacatedEvent and Occupy → Vacate (number of arrivals and the other party)` → `occupied=1 sameComp=t vacated=1 sameComp=t`
