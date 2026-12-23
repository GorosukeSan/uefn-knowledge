# timeline_element_point

> Summary: A timeline element that occupies a single point in time.Guaranteed to only update once when updated with continuous update ranges.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Timeline`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4200}
# A timeline element that occupies a single point in time.Guaranteed to only update once when updated with continuous update ranges.
timeline_element_point<native><public> := class<abstract>(timeline_element):
    @available {MinUploadedAtFNVersion := 4410}
    @editable
    # Indicates whether this point should be updated when thetimeline is being updated in a forwards direction
    CanUpdateForwards<native><public>:logic = external {}

    @available {MinUploadedAtFNVersion := 4410}
    @editable
    # Indicates whether this point should be updated when thetimeline is being updated in a backwards direction
    CanUpdateBackwards<native><public>:logic = external {}

    @editable
    @editable {}
    # The time of this point. May be +/-Inf.NaN will never be updated or queried.
    var<private> Time<native><public>:float

    # Sets this point's time.
    SetTime<native><public>(NewTime:float)<transacts>:void

    @available {MinUploadedAtFNVersion := 4410}
    # Called when the timeline is updated with a range that overlaps this point.Returns an optional interrupt reason that prematurely terminates the current update loop when set.
    Update<native><native_callable><public>():?timeline_update_interrupt
```

- `@available {MinUploadedAtFNVersion := 4200}` (usable in projects uploaded with v42.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `CanUpdateForwards` `@editable` | `CanUpdateForwards<native><public>:logic = external {}` | Indicates whether this point should be updated when thetimeline is being updated in a forwards direction |
| `CanUpdateBackwards` `@editable` | `CanUpdateBackwards<native><public>:logic = external {}` | Indicates whether this point should be updated when thetimeline is being updated in a backwards direction |
| `Time` `@editable` | `var<private> Time<native><public>:float` | The time of this point. May be +/-Inf.NaN will never be updated or queried. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [SetTime](SetTime.md) | Sets this point's time. |
| [Update](Update.md) | Called when the timeline is updated with a range that overlaps this point.Returns an optional interrupt reason that prem |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetTime(0.75) on fort_ability_damage_point{} and the defaults of Time and Amount` → `damagePoint time=0.750000 amount=100.000000`

## Specification
- UEFN editor record: `SetTime(2.5)` → 2.5, `SetTime(-1.0)` → -1 (negative values go in too).
- UEFN editor record: doing `SetTime(0.75)` at the damage point (`fort_ability_damage_point`) gives `Time` = 0.75. The default of `Amount` is 100.
- UEFN editor record: with `Time := -2` at initialization (-4 on another derived class), and -1 / -Inf / NaN in `SetTime`, they go into `Time` as is.

## Example
```verse
using { /Verse.org/Timeline }

Peek(P:timeline_element_point):float =
    P.Time
```
