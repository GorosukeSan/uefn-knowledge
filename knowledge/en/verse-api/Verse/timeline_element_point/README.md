# timeline_element_point

> Summary: A timeline element that occupies a single point in time.Guaranteed to only update once when updated with continuous update ranges.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Timeline`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4200}
# A timeline element that occupies a single point in time.Guaranteed to only update once when updated with continuous update ranges.
timeline_element_point<native><public> := class<abstract>(timeline_element):
```

- `@available {MinUploadedAtFNVersion := 4200}` (usable in projects uploaded with v42.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Time` `@editable` | `var<private> Time<native><public>:float` | The time of this point. May be +/-Inf.NaN will never be updated or queried. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [SetTime](SetTime.md) | Sets this point's time. |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetTime(0.75) on fort_ability_damage_point{} and the defaults of Time and Amount` → `damagePoint time=0.750000 amount=100.000000`
