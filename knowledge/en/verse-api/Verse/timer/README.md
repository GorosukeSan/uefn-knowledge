# timer

> Summary: timer
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
@experimental
timer<public> := class(clock, playable):
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `ReferenceClock` `@editable` | `ReferenceClock<public>:clock` |  |
| `PlayRate` `@editable` | `var PlayRate<public>:float = external {}` |  |
| `StartSeconds` `@editable` | `var StartSeconds<public>:float = external {}` |  |
| `EndSeconds` `@editable` | `var EndSeconds<public>:float = external {}` |  |

## Functions
| Function | Description (digest) |
| --- | --- |
| [SetSeconds](SetSeconds.md) |  |
| [GetSeconds](GetSeconds.md) |  |
| [Play](Play.md) |  |
| [Pause](Pause.md) |  |
| [Resume](Resume.md) |  |
| [Stop](Stop.md) |  |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `State and default values of a freshly created timer` → `seconds=0.000000 playing=false paused=false rate=1.000000 start=0.000000 end=Inf`
