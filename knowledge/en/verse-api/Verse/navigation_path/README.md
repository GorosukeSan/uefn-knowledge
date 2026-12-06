# navigation_path

> Summary: The path one `FindPath` call found. Its segments never change; each call returns a new instance.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/Navigation`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
@experimental
# The path one `FindPath` call found. Its segments never change; each call returns a new instance.
navigation_path<public> := class<epic_internal>:
```

- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `CanReachDestination` | `CanReachDestination<public>:logic` | `true` when the path ends at `DestinationPosition`; `false` when it ends at the reachable point closest to it. |
| `Segments` | `Segments<public>:[]navigation_path_segment` | The path's segments, from `StartPosition` to `DestinationPosition`, or to the closest reachable point when the path is partial; each starts where the previous o |
| `StaleEvent` | `StaleEvent<public>:listenable(tuple()) = external {}` | Fires once, with no value, when the world along this path changes, for example when a wall is built across it. An `Await` or `Subscribe` that starts after it fi |

## Functions
| Function | Description (digest) |
| --- | --- |
| [IsStale](IsStale.md) | Succeeds if the world along this path changed after the path was found, so the path may be out of date and a new `FindPa |

## Behavior in the editor
(Unverified)
