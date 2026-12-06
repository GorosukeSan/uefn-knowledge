# npc_target_info

> Summary: Information about a perceived target.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/AI`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3900}
# Information about a perceived target.
npc_target_info<native><public> := class<epic_internal>:
```

- `@available {MinUploadedAtFNVersion := 3900}` (usable in projects uploaded with v39.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Target` | `Target<native><public>:entity` | The entity that was detected. |
| `HasLineOfSight` | `var<private> HasLineOfSight<native><public>:logic` | True if the target can be seen. |
| `Attitude` | `var<private> Attitude<native><public>:team_attitude` | Attitude toward this target. |
| `LastKnownPosition` | `var<private> LastKnownPosition<public>:(/Verse.org/SpatialMath:)vector3 = external {}` | Last known position of this target. |
| `OnUpdateEvent` | `OnUpdateEvent<native><public>:listenable(tuple()) = external {}` |  |

## Notes
- Because of `epic_internal`, user code cannot inherit from or create it.
